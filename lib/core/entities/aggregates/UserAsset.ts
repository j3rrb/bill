import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import User from "../User";
import Asset from "../Asset";

interface UserAssetProps extends AbstractEntityOptionalProps {
    user: User
    asset: Asset
}

export default class UserAsset extends AbstractEntity {
    constructor(props: UserAssetProps) {
        super(props)
        Object.assign(this, props)
    }
}