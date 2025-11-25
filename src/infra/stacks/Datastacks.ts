import { RemovalPolicy, Stack, StackProps } from "aws-cdk-lib";
import { AttributeType, ITable, Table } from "aws-cdk-lib/aws-dynamodb";
import { Construct } from "constructs";
import { addSuffix } from "../utility";



export class Datastacks extends Stack {
    public readonly spaceTable: ITable;
    constructor(scope: Construct, id: string, props?: StackProps){
        super(scope, id, props);
        const suffix = addSuffix(this);
       this.spaceTable = new Table(this, 'spaceTable',{
            partitionKey: {
                name: 'spaceId',
                type: AttributeType.STRING
            },
            tableName: `spaceTable-${suffix}`,
            removalPolicy: RemovalPolicy.DESTROY
        })
    }
}