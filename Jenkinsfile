node( {
    stage 'Build clean edition'
    //env.PATH = "${tool 'Maven 3'}/bin:${env.PATH}"
    checdkout scm
    sh './gradlew clean build'

    stage 'Unit tests'
    sh './gradlew test'

    stage 'Documentation'
     sh './gradlew javadoc projectReport'
})