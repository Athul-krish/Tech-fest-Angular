var app = angular.module("techFestApp", []);

app.controller("TechFestController", function ($scope) {

    $scope.eventName = "TechFest 2026";
    $scope.organizer = "University Administration";
    $scope.participantCount = 0;
    $scope.eventDate = new Date();

    $scope.participants = [
    {
        name: "Alice",
        email: "alice@student.edu"
    },
    {
        name: "Bob",
        email: "bob@student.edu"
    }
];
});


