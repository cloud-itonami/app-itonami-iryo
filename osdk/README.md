<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-iryo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-iryo-v1`
- **Display Name**: Iryo Medical Billing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `iryoRezeptBillingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iryoRezeptBillingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `NyushaIryouEncounter` (PK: `entityId`) — A hospitalization encounter ingested from karute EMR billing hand-off, representing the clinical episode eligible for レセプト computation.
- `RezeptSanseiRecord` (PK: `entityId`) — Computed レセプト (medical fee billing record) containing point calculations and DRG classification for a given encounter.
- `RezeptLineItem` (PK: `entityId`) — Individual billing line item (診療報酬明細) within a Sansei record, representing a specific medical procedure, drug, or service.
- `RecedenDenShinsei` (PK: `entityId`) — レセ電 (electronic claim) submission record in IR/RE/HO/SY/SI/IY/TO format for online billing to payer institutions.
- `HoshouKikanShinsei` (PK: `entityId`) — Registered payer institution (保険者) with coverage rules, claim acceptance criteria, and DRG payment policies.
- `KarteHandoffRecord` (PK: `entityId`) — Billing hand-off record from karute EMR to iryo, carrying DID/AT-URI references and consent capability verification status.
