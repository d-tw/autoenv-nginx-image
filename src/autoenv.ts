import { readFileSync } from 'fs'
import { pickBy } from 'lodash'

const defaultMode = 'autoenv'
const defaultPrefix = 'APP_'

const fail = (message: string): never => {
    console.error(`[autoenv] ${message}`)
    process.exit(1)
}

const autoenvMode = (): Record<string, unknown> => {
    const prefix = process.env.AUTOENV_PREFIX ?? defaultPrefix

    return pickBy(process.env, (_, key) => key.startsWith(prefix))
}

// Matches an escaped "$${" or a "${NAME}" / "${NAME:-default}" reference
const referencePattern = /\$\$\{|\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-([^}]*))?\}/g

const globToRegExp = (glob: string): RegExp => {
    const escaped = glob.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')

    return new RegExp(`^${escaped}$`)
}

const allowedVariables = (): RegExp[] | undefined => {
    const allow = process.env.AUTOENV_FILE_INTERPOLATE_ALLOW

    if (!allow) {
        return undefined
    }

    return allow
        .split(',')
        .map(entry => entry.trim())
        .filter(entry => entry !== '')
        .map(globToRegExp)
}

const interpolateString = (value: string, allowed: RegExp[] | undefined): string =>
    value.replace(referencePattern, (_match, name?: string, fallback?: string) => {
        if (name === undefined) {
            return '${'
        }

        if (allowed && !allowed.some(pattern => pattern.test(name))) {
            return fail(`Variable ${name} is not permitted by AUTOENV_FILE_INTERPOLATE_ALLOW`)
        }

        const resolved = process.env[name]

        if (resolved !== undefined && (resolved !== '' || fallback === undefined)) {
            return resolved
        }

        if (fallback !== undefined) {
            return fallback
        }

        return fail(`Variable ${name} referenced in ${process.env.AUTOENV_FILE} is not set`)
    })

// Only string values are substituted, after parsing, so a variable's content can never alter the JSON structure
const interpolate = (value: unknown, allowed: RegExp[] | undefined): unknown => {
    if (typeof value === 'string') {
        return interpolateString(value, allowed)
    }

    if (Array.isArray(value)) {
        return value.map(item => interpolate(item, allowed))
    }

    if (typeof value === 'object' && value !== null) {
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, interpolate(item, allowed)]))
    }

    return value
}

const fileMode = (): Record<string, unknown> => {
    const path = process.env.AUTOENV_FILE

    if (!path) {
        return fail('AUTOENV_FILE must be set when AUTOENV_MODE=file')
    }

    let parsed: unknown

    try {
        parsed = JSON.parse(readFileSync(path, 'utf8'))
    } catch (error) {
        return fail(`Unable to read JSON from ${path}: ${error}`)
    }

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return fail(`${path} must contain a JSON object`)
    }

    if (process.env.AUTOENV_FILE_INTERPOLATE === 'true') {
        return interpolate(parsed, allowedVariables()) as Record<string, unknown>
    }

    return parsed as Record<string, unknown>
}

const main = () => {
    const mode = process.env.AUTOENV_MODE ?? defaultMode

    switch (mode) {
        case 'autoenv':
            console.log(JSON.stringify(autoenvMode()))
            break
        case 'file':
            console.log(JSON.stringify(fileMode()))
            break
        default:
            fail(`Unknown AUTOENV_MODE "${mode}", expected "autoenv" or "file"`)
    }
}

main()
