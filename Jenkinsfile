pipeline {
    agent {
        label 'standard'
    }

    stages {
        stage('Initial clean & build') {
            steps {
                sh 'env'
                checkout scm
                sh './gradlew clean build'
            }
        }

        stage('Quality and documentation') {
            steps {
                parallel(
                    sonar: {sh './gradlew sonarqube'},
                    javaDoc: {
                        sh './gradlew javadoc projectReport'
                        publishHTML([allowMissing: true, alwaysLinkToLastBuild: true, keepAll: true, reportDir: 'build/reports/project/dependencies', reportFiles: 'root.html', reportName: 'Dependency Report'])

                    },
                    integration: {sh './gradlew integration'}
                )
            }
        }

        stage('Publish to Artifactory') {
            when { environment name: 'BRANCH_NAME', value: 'master' }
            steps {
                script {
                    def server = Artifactory.server "default"
                    def rtGradle = Artifactory.newGradleBuild()
                    rtGradle.useWrapper = true
                    rtGradle.deployer repo: 'dev-local', server: server
                    rtGradle.resolver repo: 'dev', server: server
                    def buildInfo = rtGradle.run rootDir: ".", buildFile: 'build.gradle', tasks: 'clean artifactoryPublish'

                    server.publishBuildInfo buildInfo
                }
            }
        }
    }

    post {
        success {
            emailext body: "<p>See build result details at: <a href='${env.JOB_URL}'>${env.JOB_URL}</a></p>", mimeType: 'text/html; charset=UTF-8', recipientProviders: [[$class: 'CulpritsRecipientProvider'], [$class: 'DevelopersRecipientProvider'], [$class: 'UpstreamComitterRecipientProvider'], [$class: 'RequesterRecipientProvider']], replyTo: 'no-reply@scs-radar-lab.canadacentral.cloudapp.azure.com', subject: "${currentBuild.fullDisplayName} SUCCESS"
        }
        unstable {
            emailext body: "<p>See build result details at: <a href='${env.JOB_URL}'>${env.JOB_URL}</a></p>", mimeType: 'text/html; charset=UTF-8', recipientProviders: [[$class: 'CulpritsRecipientProvider'], [$class: 'DevelopersRecipientProvider'], [$class: 'UpstreamComitterRecipientProvider'], [$class: 'RequesterRecipientProvider']], replyTo: 'no-reply@scs-radar-lab.canadacentral.cloudapp.azure.com', subject: "${currentBuild.fullDisplayName} UNSTABLE"
        }
        failure {
            emailext body: "<p>See build result details at: <a href='${env.JOB_URL}'>${env.JOB_URL}</a></p>", mimeType: 'text/html; charset=UTF-8', recipientProviders: [[$class: 'CulpritsRecipientProvider'], [$class: 'DevelopersRecipientProvider'], [$class: 'UpstreamComitterRecipientProvider'], [$class: 'RequesterRecipientProvider']], replyTo: 'no-reply@scs-radar-lab.canadacentral.cloudapp.azure.com', subject: "${currentBuild.fullDisplayName} FAILURE"
        }
    }
}
