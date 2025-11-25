import { Stack, StackProps } from "aws-cdk-lib";
import { LambdaIntegration } from "aws-cdk-lib/aws-apigateway";
import { ITable } from "aws-cdk-lib/aws-dynamodb";
import { Code, Function as lambdaFunction, Runtime } from "aws-cdk-lib/aws-lambda";
import { Construct  } from "constructs";
import { join} from "path";

interface LambdaStackProp extends StackProps {
    spaceTableName: ITable
}

export class LambdaStack extends Stack {
    public readonly lambdaintegration: LambdaIntegration;
    constructor(scope: Construct, id: string, props: LambdaStackProp){
        super(scope, id, props);

       let lambdafunction = new lambdaFunction(this, 'custLambdaFunction', {
        runtime: Runtime.NODEJS_20_X,
        handler: 'hello.main',
        code: Code.fromAsset(join(__dirname,'..','services')),
        environment: {
            Table_Name: props?.spaceTableName.tableName
        }
        });

        this.lambdaintegration = new LambdaIntegration(lambdafunction);
    }

    
}