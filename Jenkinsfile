node () {
    stage('Initial clean & build') {
        checkout scm
        sh './gradlew clean build'
    }


    parallel(
            sonarBranch: {
                stage('Sonar analysis') {
                    sh './gradlew sonarqube'
                }
            },
            documentationBranch: {
                stage('Generate documentation') {
                    sh './gradlew javadoc projectReport'
                }
            },
            integrationBranch: {
                stage('Integration tests') {
                    sh './gradlew integration'
                }
            },
            failFast: false
    )

    if (env.BRANCH_NAME == "master") {
        stage('Publish to Artifactory') {
            def server = Artifactory.server "default"
            def rtGradle = Artifactory.newGradleBuild()
            rtGradle.useWrapper = true
            rtGradle.deployer repo: 'dev-local', server: server
            rtGradle.resolver repo: 'dev', server: server

            stage 'Gradle build'
            def buildInfo = rtGradle.run rootDir: ".", buildFile: 'build.gradle', tasks: 'clean artifactoryPublish'

            stage 'Publish build info'
            server.publishBuildInfo buildInfo

        }

    }
}