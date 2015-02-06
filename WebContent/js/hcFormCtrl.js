var phonecatApp = angular.module('hcFormApp', []);

phonecatApp.controller('hcFormCtrl', function ($scope) {

    $scope.devices = [
        {'name': 'Diffuser Pump', 'code': 'q49587-X4', 'contacts': [{'first': 'Corey', 'last': 'Groves'}, {'first': 'Dude', 'last': 'Jones'}]},
        {'name': 'EKG', 'code': 'WRIFOWIRG-WW4-99X', 'contacts': []},
        {'name': 'Force Ventilator', 'code': 'w23984987', 'contacts': []},
        {'name': 'ET Vitals Monitor', 'code': 'SD38376-99E', 'contacts': []}
    ];

    $scope.addDevice = function () {
        $scope.devices.push({'name': '', 'code': '', 'contacts': []});
    };

    $scope.deleteDevice = function (index) {
        $scope.devices.splice(index, 1);
    };

    $scope.addContact = function (device) {
        device.contacts.push({'first': '', 'last': ''});
    };

    $scope.deleteContact = function (device, index) {
        device.contacts.splice(index, 1);
    };
});