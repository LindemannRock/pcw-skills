# Start Prerelease or Release-Candidate Preparation

Apply the package release workflow using the adopter's explicit prerelease/RC policy.

Freeze prerelease version semantics, candidate identity, intended channel, upgrade/replace behavior, artifact naming, support scope, expiration or promotion policy, and required gates. Do not weaken ordinary invariants merely because the channel is non-final.

Keep prerelease readiness narrow. It does not imply final-channel readiness, publication authorization, or eventual promotion. Build and verify exact artifacts, consume only current dependent claims, record known limitations, and return the candidate for independent revalidation without publishing it.
