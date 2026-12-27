# Minimal Sanitized Example

Fictional project `Northstar` prepares a prerelease archive for channel `preview-ring`. These names are adopter data, not built-in release types or providers.

## Frozen profile and trigger

The profile declares an archive format, version policy, two runtime rows, one data-service row, a direct and transitive dependency model, an exact package-content allowlist, and no signing. The pre-build candidate source identity includes the source snapshot, profile digest, resolution digest, build profile, independently frozen support-requirement profile digest, and input claims. Completed compatibility results are downstream. The final release candidate identity adds their digest plus the verified artifact and evidence digests after build.

An owning product workflow supplies an authorized `snapshot:n0` to `snapshot:n1` transition changing `product/engine.mjs`. That trigger invalidates the release-note coverage claim. Release consumes the trigger read-only; it does not claim authority over the product edit.

## Release-only correction

The authority issuer freezes a new `snapshot:n1`-bound capability allowing only:

```text
release/manifest.json
release/notes.md
```

and denying:

```text
product/**
documentation/**
locales/**
policy/**
.lifecycle/**
```

The separate writer updates both authorized release-owned files, producing `snapshot:n2`. Result-bound manifest and consistency checks pass. The kernel accepts `snapshot:n1` to `snapshot:n2`, which means only that it is eligible for independent release revalidation.

## Build and validation

An externally supplied bounded build plan runs against frozen `snapshot:n2`. The artifact inventory records one archive's byte size, byte digest, complete allowed contents, build-profile digest, and resolution digest. A post-build recapture remains `snapshot:n2`.

The main validator independently confirms both transitions, upstream truth stability, artifact derivation, two exact environment rows, fresh install and upgrade scenarios, current narrow documentation/localization claims, cleanup, and no open HOLD. It may record `release-ready: true` only for this exact prerelease candidate and `preview-ring` scope.

The record remains:

```text
publication-authorized-at-readiness: false
published-at-readiness: false
post-publication-verified-at-readiness: false
```

No tag, signature, push, publication, submission, deployment, or communication occurs.

## No-correction contrast

If the owning trigger had not invalidated any release dependency, the validator could revalidate at `snapshot:n1`. A tool requiring a transition could evaluate a coherent empty `snapshot:n1` to `snapshot:n1` record. It would not invent a release metadata change.

## Limits

The example does not authenticate authority or provenance and does not cryptographically link version-1 evidence and evaluation artifacts. It does not prove unlisted environments, external destination state, signing, publication, or standalone product readiness.
