import { AssetIncomeTypeEnum, AssetStatusEnum, AssetTypeEnum, RiskLevelEnum, ValuationMethodEnum } from "@/utils/enums";
import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface AssetProps extends AbstractEntityOptionalProps {
    name: string;
    description: string | null;
    value: number | null;
    type: AssetTypeEnum
    acquisitionDate: Date | null
    acquisitionCost: number
    valuationMethod: ValuationMethodEnum
    currency: string | null
    liquidityRisk: RiskLevelEnum
    riskLevel: RiskLevelEnum | number;
    incomeType: AssetIncomeTypeEnum
    status: AssetStatusEnum
}

export default class Asset extends AbstractEntity {
    constructor(props: AssetProps) {
        super(props)
        Object.assign(props)
    }
}