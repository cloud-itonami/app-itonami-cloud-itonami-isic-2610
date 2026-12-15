import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2610 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFabLot = defineObject({
  apiName: "FabLot",
  displayName: "Fab Lot",
  pluralDisplayName: "Fab Lots",
  description: "A semiconductor manufacturing lot received at the fab for processing through defined process steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    waferCount: int(),
    intakeTimestamp: ts(),
    nodeGeneration: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessStep = defineObject({
  apiName: "ProcessStep",
  displayName: "Process Step",
  pluralDisplayName: "Process Steps",
  description: "A discrete manufacturing process step dispatched to a fab lot, including equipment and recipe assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepName: str(),
    equipmentId: str(),
    recipeId: str(),
    dispatchTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyRequirement = defineObject({
  apiName: "SafetyRequirement",
  displayName: "Safety Requirement",
  pluralDisplayName: "Safety Requirements",
  description: "A process-safety requirement that must be verified before a lot can proceed through manufacturing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requirementCode: str(),
    severityLevel: str(),
    verificationTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefectScreening = defineObject({
  apiName: "DefectScreening",
  displayName: "Defect Screening",
  pluralDisplayName: "Defect Screenings",
  description: "A process-defect screening record capturing inspection results and defect classification for a wafer or lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    defectType: str(),
    defectDensity: dbl(),
    screeningTimestamp: ts(),
    isPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldAudit = defineObject({
  apiName: "YieldAudit",
  displayName: "Yield Audit",
  pluralDisplayName: "Yield Audits",
  description: "A yield-audit finalization record summarizing manufacturing outcomes, yield metrics, and disposition for a completed lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    yieldPercent: dbl(),
    goodDieCount: int(),
    totalDieCount: int(),
    auditTimestamp: ts(),
    dispositionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabEquipment = defineObject({
  apiName: "FabEquipment",
  displayName: "Fab Equipment",
  pluralDisplayName: "Fab Equipments",
  description: "A piece of semiconductor manufacturing equipment registered in the fab operations registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    vendorId: str(),
    calibrationTimestamp: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLotContainsProcessStep = defineLink({
  apiName: "lotContainsProcessStep",
  one: {
    object: objFabLot,
    metadata: {
      apiName: "processSteps",
      displayName: "processSteps",
      pluralDisplayName: "processSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessStep,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessStepUsesEquipment = defineLink({
  apiName: "processStepUsesEquipment",
  one: {
    object: objProcessStep,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabEquipment,
    metadata: {
      apiName: "processStep",
      displayName: "processStep",
      pluralDisplayName: "processStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotRequiresSafety = defineLink({
  apiName: "lotRequiresSafety",
  one: {
    object: objFabLot,
    metadata: {
      apiName: "safetyRequirements",
      displayName: "safetyRequirements",
      pluralDisplayName: "safetyRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyRequirement,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotScreenedForDefects = defineLink({
  apiName: "lotScreenedForDefects",
  one: {
    object: objFabLot,
    metadata: {
      apiName: "defectScreenings",
      displayName: "defectScreenings",
      pluralDisplayName: "defectScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefectScreening,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotFinalizedByYieldAudit = defineLink({
  apiName: "lotFinalizedByYieldAudit",
  one: {
    object: objFabLot,
    metadata: {
      apiName: "yieldAudits",
      displayName: "yieldAudits",
      pluralDisplayName: "yieldAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYieldAudit,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeLot = defineCreateObjectAction({
  objectType: objFabLot,
  apiName: "intake-lot",
  displayName: "Intake Lot",
  description: "Register a new semiconductor manufacturing lot at fab intake, assigning lot code and recording wafer count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    waferCount: reqInt(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchProcessStep = defineCreateObjectAction({
  objectType: objProcessStep,
  apiName: "dispatch-process-step",
  displayName: "Dispatch Process Step",
  description: "Dispatch a process step to a fab lot with assigned equipment and recipe.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepName: reqStr(),
    equipmentId: reqStr(),
    recipeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySafetyRequirement = defineCreateObjectAction({
  objectType: objSafetyRequirement,
  apiName: "verify-safety-requirement",
  displayName: "Verify Safety Requirement",
  description: "Record verification of a process-safety requirement for a lot before proceeding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requirementCode: reqStr(),
    severityLevel: reqStr(),
    verificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenProcessDefects = defineCreateObjectAction({
  objectType: objDefectScreening,
  apiName: "screen-process-defects",
  displayName: "Screen Process Defects",
  description: "Perform defect screening on a lot and record inspection results and pass/fail disposition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    defectType: reqStr(),
    defectDensity: reqDbl(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeYieldAudit = defineCreateObjectAction({
  objectType: objYieldAudit,
  apiName: "finalize-yield-audit",
  displayName: "Finalize Yield Audit",
  description: "Finalize yield audit for a completed lot, recording yield metrics and disposition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    yieldPercent: reqDbl(),
    goodDieCount: reqInt(),
    totalDieCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterEquipment = defineCreateObjectAction({
  objectType: objFabEquipment,
  apiName: "register-equipment",
  displayName: "Register Equipment",
  description: "Register a new piece of fab equipment in the operations registry with calibration status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    vendorId: reqStr(),
    calibrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
