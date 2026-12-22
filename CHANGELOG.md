## [3.1.2](https://github.com/d-tw/autoenv-nginx-image/compare/v3.1.1...v3.1.2) (2026-12-22)

### Bug Fixes

* **deps:** resolve tar, glob and minimatch to patched versions ([beb6a8d](https://github.com/d-tw/autoenv-nginx-image/commit/beb6a8d9443248d3a070a78354bfa8dd6e4e6776))

## [3.1.1](https://github.com/d-tw/autoenv-nginx-image/compare/v3.1.0...v3.1.1) (2026-12-21)

### Bug Fixes

* bump base image to rebuild with patched busybox and sqlite ([618f653](https://github.com/d-tw/autoenv-nginx-image/commit/618f653956208c2de7edee098e13c23636749ff4))

# [3.1.0](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.8...v3.1.0) (2026-12-14)

### Features

* support env var interpolation in file mode ([db4dafc](https://github.com/d-tw/autoenv-nginx-image/commit/db4dafc83820be4a8ff2446a1fdf29cac34d9066))

## [3.0.8](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.7...v3.0.8) (2026-12-14)

### Bug Fixes

* bump pinned nodejs apk version ([17d710b](https://github.com/d-tw/autoenv-nginx-image/commit/17d710b16f67c90160e221ffc0d52fe94892ba04))

## [3.0.7](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.6...v3.0.7) (2026-11-28)

### Bug Fixes

* bump base image to rebuild with patched libxml2 ([ae0729d](https://github.com/d-tw/autoenv-nginx-image/commit/ae0729dbc217fb4086785d344a32b0097d2b4e59))

## [3.0.6](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.5...v3.0.6) (2026-11-23)

### Bug Fixes

* resolve minimatch 9.x to 11 to patch globparts DoS ([aa67295](https://github.com/d-tw/autoenv-nginx-image/commit/aa67295fe6b753db1899b5712bd66925cd5ef501))

## [3.0.5](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.4...v3.0.5) (2026-11-23)

### Bug Fixes

* bump base image to rebuild with patched openssl and libxml2 ([2694cd6](https://github.com/d-tw/autoenv-nginx-image/commit/2694cd610a04a05a409d4203e86acc75d660fcb0))

## [3.0.4](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.3...v3.0.4) (2026-11-14)

## [3.0.3](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.2...v3.0.3) (2026-11-13)


### Bug Fixes

* bump pinned nodejs apk version ([a49a3df](https://github.com/d-tw/autoenv-nginx-image/commit/a49a3df2627b3093abd8573564cfb049d5cd4d9f))

## [3.0.2](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.1...v3.0.2) (2026-11-02)


### Bug Fixes

* upgrade alpine packages to patch curl CVEs ([1a5bb7b](https://github.com/d-tw/autoenv-nginx-image/commit/1a5bb7b73c8cb7fe353a07f44c66b4f99a7d741e))

## [3.0.1](https://github.com/d-tw/autoenv-nginx-image/compare/v3.0.0...v3.0.1) (2026-11-01)


### Bug Fixes

* **deps:** patch vulnerable transitive dependencies ([4734059](https://github.com/d-tw/autoenv-nginx-image/commit/4734059bac2aee6a36ed5ca768884bdeae766340))

# [3.0.0](https://github.com/d-tw/autoenv-nginx-image/compare/v2.3.4...v3.0.0) (2026-11-01)


* feat!: add AUTOENV_MODE with autoenv and file modes, stop exposing PORT ([00fb5b4](https://github.com/d-tw/autoenv-nginx-image/commit/00fb5b4a664fdff3d9d29610665569309c830af5))


### BREAKING CHANGES

* PORT and the prefixed PORT key are no longer included in the exposed config. nginx still reads PORT from the environment.

## [2.3.4](https://github.com/d-tw/autoenv-nginx-image/compare/v2.3.3...v2.3.4) (2026-10-31)


### Bug Fixes

* escape injected config, await nginx config write and harden nginx headers ([a4f28f2](https://github.com/d-tw/autoenv-nginx-image/commit/a4f28f21b52c9251283d91186b0e18a184accbb7))

## [2.3.3](https://github.com/d-tw/autoenv-nginx-image/compare/v2.3.2...v2.3.3) (2026-10-29)


### Bug Fixes

* bump base image and pin brotli-libs 1.2.1-r0 for CVE-2026-111497 ([f2b5da3](https://github.com/d-tw/autoenv-nginx-image/commit/f2b5da3e83744d04b6f350bd28130960b48d5720))

## [2.3.2](https://github.com/d-tw/autoenv-nginx-image/compare/v2.3.1...v2.3.2) (2026-10-26)


### Bug Fixes

* bump nginx:alpine base and apk pins for CVE refresh ([2862692](https://github.com/d-tw/autoenv-nginx-image/commit/2862692f71c22537dc6b6d6a3258e4e32c7bdbc9))
* update base image, apk pins and npm deps to resolve vulnerabilities ([6022fda](https://github.com/d-tw/autoenv-nginx-image/commit/6022fdab536e47232858c8c37d02f6606dfafd5f))

## [2.3.1](https://github.com/d-tw/autoenv-nginx-image/compare/v2.3.0...v2.3.1) (2026-04-27)


### Bug Fixes

* bump nginx:alpine base and apk pins for CVE refresh ([53a988e](https://github.com/d-tw/autoenv-nginx-image/commit/53a988e720ee9903f5a5e6371ec8eb150e643ad4))

# [2.3.0](https://github.com/d-tw/autoenv-nginx-image/compare/v2.2.0...v2.3.0) (2026-01-12)


### Bug Fixes

* exclude test files from formatting ([7299138](https://github.com/d-tw/autoenv-nginx-image/commit/72991381d869381c6649800acf016de11fc61889))
* tests ([c45d462](https://github.com/d-tw/autoenv-nginx-image/commit/c45d46278e18acbc3046718f6c8d4196cc081519))


### Features

* all html files get config injection ([e80686a](https://github.com/d-tw/autoenv-nginx-image/commit/e80686ae194713d46bd24f6ab2ff454123bcfe8f))

# [2.2.0](https://github.com/d-tw/autoenv-nginx-image/compare/v2.1.1...v2.2.0) (2025-12-22)


### Features

* inject config into index.html ([db7404d](https://github.com/d-tw/autoenv-nginx-image/commit/db7404d4b26a3097622576d8b62ea6e34d72d0ea))

## [2.1.1](https://github.com/d-tw/autoenv-nginx-image/compare/v2.1.0...v2.1.1) (2025-12-12)


### Bug Fixes

* caching ([82bdf7c](https://github.com/d-tw/autoenv-nginx-image/commit/82bdf7cf8e2678460e4976fd1f33fa7a39cb37b7))
* deps ([96451fb](https://github.com/d-tw/autoenv-nginx-image/commit/96451fb1429ebb848bfc126df3b74431fa14832d))
* improved location handling ([7a49d02](https://github.com/d-tw/autoenv-nginx-image/commit/7a49d020d0877be8ebf22be4d5f311cf9c855045))

# [2.1.0](https://github.com/d-tw/autoenv-nginx-image/compare/v2.0.0...v2.1.0) (2025-05-01)


### Features

* add env header cookie ([30ac60a](https://github.com/d-tw/autoenv-nginx-image/commit/30ac60ab2dcdcc5e9978eb2721bbdabc90407243))

# [2.0.0](https://github.com/d-tw/autoenv-nginx-image/compare/v1.2.2...v2.0.0) (2022-07-21)


### Bug Fixes

* remove extra slash from healthcheck ([f2bcd50](https://github.com/d-tw/autoenv-nginx-image/commit/f2bcd5059655482c1bdb75f24f1dca27a4ec6f8b))
* update deps ([50a5db5](https://github.com/d-tw/autoenv-nginx-image/commit/50a5db553a6e3acf64b4e9cc834cf22f945fb57f))

## [1.2.2](https://github.com/d-tw/autoenv-nginx-image/compare/v1.2.1...v1.2.2) (2022-01-04)


### Bug Fixes

* correct release tag ([6ee0a81](https://github.com/d-tw/autoenv-nginx-image/commit/6ee0a81d563c195884e35cbab23d2756185cff18))

## [1.2.1](https://github.com/d-tw/autoenv-nginx-image/compare/v1.2.0...v1.2.1) (2022-01-04)

# [1.2.0](https://github.com/d-tw/autoenv-nginx-image/compare/v1.1.1...v1.2.0) (2022-01-04)


### Features

* refactor ([#20](https://github.com/d-tw/autoenv-nginx-image/issues/20)) ([df44dd8](https://github.com/d-tw/autoenv-nginx-image/commit/df44dd822a5179a6f8b06beca97b3eaf315f4c1a))
