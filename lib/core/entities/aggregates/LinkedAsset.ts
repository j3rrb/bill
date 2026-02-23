import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import AccountRecurrentTransaction from "./AccountRecurrentTransaction";
import UserAsset from "./UserAsset";

interface LinkedAssetProps extends AbstractEntityOptionalProps {
    recurrentTransaction: AccountRecurrentTransaction
    asset: UserAsset
}

export default class LinkedAsset extends AbstractEntity {
    constructor(props: LinkedAssetProps) {
        super(props)
        Object.assign(this, props)
    }
}