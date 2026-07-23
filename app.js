var app = angular.module("techFestApp", []);

app.controller("TechFestController", function ($scope) {
  $scope.eventName = "TechFest 2026";
  $scope.organizer = "University Administration";
  $scope.participantCount = 0;
  $scope.eventDate = new Date();

  //participants
  $scope.participants = [
    {
      name: "Alice",
      email: "alice@student.edu",
    },
    {
      name: "Bob",
      email: "bob@student.edu",
    },
  ];

  //department
  $scope.categories = [
    "AI",
    "Web Development",
    "Cyber Security",
    "Cloud Computing",
    "Robotics",
    "IoT",
  ];

  $scope.selectedCategory = $scope.categories[0];
  $scope.registrationFee = 500;

  //add participant
  $scope.newParticipant = {
    name: "",
    email: "",
  };
});
