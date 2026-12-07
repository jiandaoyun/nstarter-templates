#!groovy
pipeline {
    agent { label 'aliyun' }

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '5', artifactNumToKeepStr: '3'))
    }

    parameters {
        string(name: 'REGION', defaultValue: 'cn-hangzhou', description: '函数和 ACR 的地域')
        string(name: 'FUNCTION_NAME', defaultValue: '', description: '目标函数名')
        string(name: 'FC_IMAGE', defaultValue: '', description: '含版本标签的 ACR 镜像地址')
    }

    stages {
        stage('Deploy') {
            steps {
                sh 'make deploy'
            }
        }
    }
}
