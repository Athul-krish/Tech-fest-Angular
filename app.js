var app = angular.module("techFestApp", []);

app.controller("TechFestController", function ($scope) {

    // Dashboard
    $scope.eventName = "TechFest 2026";
    $scope.organizer = "University Administration";
    $scope.eventDate = new Date();
    $scope.eventId = "EVT001";
    $scope.registrationFee = 500;
    $scope.organizerColor = "blue";

    // Participants
    $scope.participants = [
        {
            name: "Alice",
            email: "alice@student.edu",
            phone: "9876543210"
        },
        {
            name: "Bob",
            email: "bob@student.edu",
            phone: "9123456789"
        }
    ];

    $scope.participantCount = $scope.participants.length;

    // Categories
    $scope.categories = [
        "AI",
        "Web Development",
        "Cyber Security",
        "Cloud Computing",
        "Robotics",
        "IoT"
    ];

    $scope.selectedCategory = $scope.categories[0];

    // New Participant
    $scope.newParticipant = {
        name: "",
        email: "",
        phone: ""
    };

    // Register Participant
    $scope.submitRegistration = function () {

        if ($scope.registrationForm.$valid) {

            $scope.participants.push({
                name: $scope.newParticipant.name,
                email: $scope.newParticipant.email,
                phone: $scope.newParticipant.phone
            });

            $scope.participantCount = $scope.participants.length;

            $scope.newParticipant = {
                name: "",
                email: "",
                phone: ""
            };

            $scope.registrationForm.$setPristine();
            $scope.registrationForm.$setUntouched();
        }
    };

});