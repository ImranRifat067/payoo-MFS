document
  .getElementById("loginButton")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const mobileNumber = 12345678;
    const pinNumber = 1234;

    const mobileNumberValue = document.getElementById("mobile-number").value;
    // console.log(mobileNumberValue);
    const convertedMobileNumberValue = parseInt(mobileNumberValue);

    const pinNumberValue = document.getElementById("pin-number").value;
    // console.log(pinNumberValue);
    const convertedPinNumberValue = parseInt(pinNumberValue);

    if (
      mobileNumber === convertedMobileNumberValue &&
      pinNumber === convertedPinNumberValue
    ) {
      window.location.href = "./home.html";
    } else {
      alert("invalid");
    }
  });
