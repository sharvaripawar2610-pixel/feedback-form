var app = angular.module('feedbackApp', []);

app.controller('FeedbackController', function($scope) {

$scope.feedback = {};
$scope.submittedFeedback = {};
$scope.successMessage = "";
$scope.ratingError = false;
$scope.showCard = false;

$scope.setRating = function(star){
    $scope.feedback.rating = star;
    $scope.ratingError = false;
};

$scope.submitFeedback = function(form){

    $scope.ratingError = false;

    if(!$scope.feedback.rating){
        $scope.ratingError = true;
    }

    if(form.$valid && $scope.feedback.rating){

        $scope.submittedFeedback = angular.copy($scope.feedback);
        $scope.successMessage = "Feedback submitted successfully!";
        $scope.showCard = true;

        $scope.feedback = {};
        form.$setPristine();
        form.$setUntouched();
    }

};

$scope.resetForm = function(form){

    $scope.feedback = {};
    $scope.submittedFeedback = {};
    $scope.successMessage = "";
    $scope.showCard = false;
    $scope.ratingError = false;

    form.$setPristine();
    form.$setUntouched();

};

});