import { testEnv } from "../../utils/test-env";
import { customerLogin } from "../../utils/customer-login";
import { fareEstimateAll } from "../../api/customer/fareEstimateAll";
import { getAllOnlineVehicles } from "../../api/customer/getAllOnlineVehicles";
import { lastDuePayment } from "../../api/customer/lastDuePayment";
import { confirmPickup } from "../../api/customer/confirmPickup";
import { bookRide } from "../../api/customer/bookRide";
import { driverSignin } from "../../utils/driver-login";
import { scanQRForVehicle } from "../../api/driver/scanQRForVehicle";
import { driverAvailability } from "../../api/driver/driverAvailability";
import { driverLocation } from "../../api/driver/driverLocation";
import { jobAcknowledge } from "../../api/driver/jobAcknowledge";
import { configToken } from "../../api/customer/configToken";
import { respondToBooking } from "../../api/driver/respondToBooking";
import { updateRideStatus } from "../../api/driver/updateRideStatus";
import { markAsPaid } from "../../api/driver/markAsPaid";
import { reviewAndRating } from "../../api/driver/reviewAndRating";
import { bookingDetails } from "../../api/customer/bookingDetails";
import { viewAccounts } from "../../api/customer/viewAccounts";
import { storeCategorySettings } from "../../api/customer/storeCategorySettings";
import { odrdToken } from "../../api/customer/odrdToken";
import { rentalPackages } from "../../api/customer/rentalPackages";
import { formatDate } from "../../utils/format-date";
import { bookingsAssigned } from "../../api/driver/bookingsAssigned";
import { driverDetails } from "../../api/driver/driverDetails";
import { activeRide } from "../../api/customer/activeRides";
import { ratableAttribute } from "../../api/customer/ratableAttribute";
import { customerRating } from "../../api/customer/customerRating";
import { updateRentalPackage } from "../../api/customer/updateRentalPackage";
import { jobPending } from "../../api/driver/jobPending";

describe("Rental City Ride booking flow with multi stops", () => {
  let customerAuthToken: string;
  let jobId: string;
  let driverAuthToken: string;
  const vehicleId = testEnv.VEHICLE_ID;
  let estimateId: string;
  let otpId: number;
  let rentalOtpId: number;
  let packageId: string | undefined;
  let upgradePackageId: string | undefined;
  let vehicleTypeId: string | undefined;
  const pickup =
    "19, DN Block, Sector V, Bidhannagar, Kolkata, West Bengal 700091, India";
  const drop =
    "BJ Market Complex, BJ Block, Sector II, Bidhannagar, Kolkata, West Bengal, India";
  const dropLatLong = "22.590658,88.4258188";
  let fare: number;
  const stop =
    "Biswa Bangla Gate, Biswa Bangla Underpass, Action Area 1D, Newtown, New Town, West Bengal, India";
  const stopLatLong = "22.57878, 88.47182";
  let stopId: string;

  // Sign In as a customer
  test("Sign In as a [customer]", async () => {
    customerAuthToken = await customerLogin();
    expect(customerAuthToken).not.toBe(null);
  });

  test("Get config auth token", async () => {
    const configTokenResponse = await configToken(customerAuthToken);
    expect(configTokenResponse.message).toBe("Success.");
    customerAuthToken = configTokenResponse.data.token.accessToken;
  });

  // Get the fare estimate for all vehicle types
  test("Fare Estimate All as a [customer]", async () => {
    try {
      const fareEstimateResponse = await fareEstimateAll(
        customerAuthToken,
        pickup,
        drop,
        dropLatLong,
        stopLatLong
      );
      estimateId = fareEstimateResponse.data[0].estimateId;
      fare = fareEstimateResponse.data[0].subTotal;

      expect(fareEstimateResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // View all the accounts
  test("View all the accounts", async () => {
    try {
      const viewAccountsResponse = await viewAccounts(customerAuthToken);
      expect(viewAccountsResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Store category settings
  test("Store category settings", async () => {
    try {
      const storeCategorySettingsResponse = await storeCategorySettings(
        customerAuthToken
      );
      expect(storeCategorySettingsResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Get all online vehicles
  test("Get all online vehicles as a [customer] and store the city vehicle id", async () => {
    try {
      const onlineVehicleResponse = await getAllOnlineVehicles(
        customerAuthToken
      );
      expect(onlineVehicleResponse.message).toBe("Success");
      expect(onlineVehicleResponse.data.customerData.id).toBe(
        testEnv.CUSTOMER_ID
      );

      const vehicleCityRideType = onlineVehicleResponse.data.vehicleTypes.find(
        (vehicleType) => vehicleType.typeName === testEnv.VEHICLE_TYPE_NAME_CITY
      );
      vehicleTypeId = vehicleCityRideType?.typeId;
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // ODRD token
  test("ODRD Token", async () => {
    try {
      const odrdTokenResponse = await odrdToken();
      expect(odrdTokenResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Get the rental package of that city
  test("Fetch Rental Packages as a [customer]", async () => {
    try {
      const rentalPackageResponse = await rentalPackages(customerAuthToken);
      packageId = rentalPackageResponse.data[0].id;
      upgradePackageId = rentalPackageResponse.data[1].id;
      expect(rentalPackageResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Get the last due payment details
  test("Last Due payment details as a [customer]", async () => {
    try {
      const lastDuePayResponse = await lastDuePayment(customerAuthToken);

      expect(lastDuePayResponse.message).toBe("Success.");
      expect(lastDuePayResponse.data).not.toBe(null);
      expect(lastDuePayResponse.data.isLastDueAvailable).not.toBe(null);
      expect(lastDuePayResponse.data.lastDueMsg).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Confirm the pickup location
  test("Confirm Pickup as a [customer]", async () => {
    try {
      const pickupResponse = await confirmPickup(customerAuthToken);
      expect(pickupResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Driver Sign In
  test("[Driver] Sign In", async () => {
    try {
      const driverSignIn = await driverSignin(testEnv.DRIVER_MOBILE);
      driverAuthToken = driverSignIn.data.token.accessToken;
      expect(driverSignIn.data.driverId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Scan QR to assign the vehicle
  test("Scan QR to login to city vehicle as a [driver]", async () => {
    try {
      const scanResponse = await scanQRForVehicle(
        driverAuthToken,
        testEnv.VEHICLE_ID
      );

      expect(scanResponse.message).toBe("Success.");
      expect(scanResponse.data.vehicleTyps[0].vehicleId).toBe(vehicleId);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Make the driver online
  test("Check driver availability and make him online with the city EV as a [driver]", async () => {
    try {
      const driverAvailabilityResponse = await driverAvailability(
        driverAuthToken,
        3,
        testEnv.VEHICLE_ID,
        testEnv.CITY_ID,
        testEnv.STORE_ID
      );

      expect(driverAvailabilityResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Book the ride as a customer
  test("Book the city rental ride as a [customer]", async () => {
    try {
      if (packageId && vehicleTypeId) {
        const rideBookPayload = {
          amount: `${fare}`,
          areaPickupId: "",
          areaPickupTitle: "",
          areaZoneId: "",
          areaZoneTitle: "",
          bookingDate: formatDate(),
          bookingPreference: "",
          bookingService: "",
          bookingType: 1,
          cardId: "",
          cardType: "",
          customerCountryCode: " ",
          customerEmail: testEnv.CUSTOMER_EMAIL,
          customerName: testEnv.CUSTOMER_NAME,
          customerNumber: testEnv.CUSTOMER_MOBILE,
          deviceId: "d5261523216f9cbc",
          deviceTime: formatDate(),
          deviceType: 2,
          distFare: "0.0",
          distance: "2.53",
          dropAddress:
            "BJ Market Complex, BJ Block, Sector II, Bidhannagar, Kolkata, West Bengal, India",
          dropArea: "",
          dropCity: "",
          dropCountry: "",
          dropLatitude: "22.590658",
          dropLongitude: "88.4258188",
          dropPlaceId: "",
          dropPlaceName: "BJ Market Complex",
          dropPostalCode: "",
          dropState: "",
          dropTaggedAs: "BJ Market Complex",
          duration: "9.0",
          dropEloc: "",
          estimateId,
          extraNotes: "",
          favoriteDriverId: "",
          instituteUserId: "",
          isMultiStop: true,
          isSomeOneElseBooking: 0,
          last4: "",
          multiStops: [
            {
              dropAddress: stop,
              dropArea: "",
              dropCity: "",
              dropCountry: "",
              dropPlaceId: "",
              dropPlaceName: "Biswa Bangla Gate",
              dropPostalCode: "",
              dropState: "",
              dropTaggedAs: "",
              location: {
                dropLatitude: 22.57878,
                dropLongitude: 88.47182,
              },
            },
          ],
          numOfPassanger: "",
          onlinePaymentMethod: 1,
          packageId,
          paidBy: "",
          payByRewardWallet: false,
          payByWallet: "1",
          paymentGatewayName: "paymentType",
          paymentType: 1,
          pickupAddress:
            "19, DN Block, Sector V, Bidhannagar, Kolkata, West Bengal 700091, India",
          pickupArea: "",
          pickupCity: "",
          pickupCountry: "India",
          pickupLatitude: "22.5774914",
          pickupLongitude: "88.43132829999999",
          pickupPlaceId: "",
          pickupPlaceName: "Kolkata",
          pickupPostalCode: "700091",
          pickupState: "",
          pickupTaggedAs: "Kolkata",
          promoCode: "",
          promoCodeId: "",
          serviceType: 2,
          timeFare: "0.00",
          userVehicleId: "",
          vehicleTypeId,
        };

        const bookRideResponse = await bookRide(
          rideBookPayload,
          customerAuthToken
        );

        jobId = bookRideResponse.data.bookingId;
        expect(jobId).not.toBe(null);
        expect(bookRideResponse.message).toBe(
          "Thanks for the booking ! We will get the best possible rider and send you the booking details shortly !"
        );
      }
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Check the location of the driver
  test("Check driver location as a [driver]", async () => {
    try {
      const checkDriverLocation = await driverLocation(driverAuthToken);
      expect(checkDriverLocation.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  if (testEnv.IS_BACKEND_ISSUE === "false") {
    test("Job pending request ride details", async () => {
      try {
        const jobPendingResponse = await jobPending(driverAuthToken);
        stopId = jobPendingResponse.data.multiStops[0].id;
        expect(jobPendingResponse.data.jobId).toBe(jobId);
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Acknowledge the ride as a driver with polling
    test("Acknowledge the ride as a driver", async () => {
      try {
        const acknowledgeRideResponse = await jobAcknowledge(
          jobId,
          driverAuthToken
        );
        expect(acknowledgeRideResponse?.message).toBe("Success");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Respond to the booking
    test("Respond to the booking as a [driver]", async () => {
      try {
        const respondToBookingResponse = await respondToBooking(
          driverAuthToken,
          jobId
        );
        expect(respondToBookingResponse.message).toBe("Success");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });
  }
  // Get the bookings assigned
  test("Get the bookings assigned", async () => {
    try {
      const bookingsAssignedResponse = await bookingsAssigned(driverAuthToken);

      expect(bookingsAssignedResponse.message).toBe("Success.");
      expect(bookingsAssignedResponse.data).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  //Get the driver details
  test("Get driver details", async () => {
    try {
      const driverDetailsResponse = await driverDetails(driverAuthToken);
      expect(driverDetailsResponse.data.token).not.toBe(null);
      expect(driverDetailsResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Get the booking details as the customer
  test("Get the booking details as the [customer]", async () => {
    try {
      const customerBookingDetails = await bookingDetails(
        customerAuthToken,
        jobId
      );
      otpId = customerBookingDetails.data.customerOtp;
      rentalOtpId = customerBookingDetails.data.customerRentalOtp;
      expect(customerBookingDetails.message).toBe("Success.");
      expect(otpId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  if (testEnv.IS_BACKEND_ISSUE === "false") {
    // Upgrade the rental package as a customer
    test("Update rental packages as a [customer]", async () => {
      try {
        if (upgradePackageId) {
          const upgradeRentalPackageResponse = await updateRentalPackage(
            customerAuthToken,
            jobId,
            upgradePackageId
          );
          expect(upgradeRentalPackageResponse.message).toBe("Success.");
        }
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Update the Ride status
    test("Update Ride status as [driver] as got the ride", async () => {
      try {
        const updateRideResponse: { message: string } = await updateRideStatus(
          driverAuthToken,
          jobId,
          6,
          "",
          "customerOtp",
          "",
          1
        );
        expect(updateRideResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Update the Ride status
    test("Update Ride status as [driver] as reached the pickup location", async () => {
      try {
        const updateRideResponse: { message: string } = await updateRideStatus(
          driverAuthToken,
          jobId,
          7,
          "",
          "customerOtp",
          "",
          1
        );
        expect(updateRideResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Update the Ride status
    test("Update Ride status as [driver] started the ride", async () => {
      try {
        const updateRideResponse: { message: string } = await updateRideStatus(
          driverAuthToken,
          jobId,
          9,
          `${otpId}`,
          "customerOtp",
          stopId,
          2
        );
        expect(updateRideResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Update the Ride status
    test("Update Ride status as [driver] arrived at the stop", async () => {
      try {
        const updateRideResponse: { message: string } = await updateRideStatus(
          driverAuthToken,
          jobId,
          9,
          ``,
          "customerOtp",
          stopId,
          3
        );
        expect(updateRideResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Update the Ride status
    test("Update Ride status as [driver] waiting for passenger at the stop", async () => {
      try {
        const updateRideResponse: { message: string } = await updateRideStatus(
          driverAuthToken,
          jobId,
          10,
          ``,
          "customerOtp",
          "",
          1
        );
        expect(updateRideResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Update the Ride status
    test("Update Ride status as [driver] as end the ride", async () => {
      try {
        const updateRideResponse: { message: string } = await updateRideStatus(
          driverAuthToken,
          jobId,
          12,
          `${rentalOtpId}`,
          "customerRentalOtp",
          "",
          0
        );
        expect(updateRideResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });

    // Mark the ride amount as Paid
    test("Mark as Paid as a [driver]", async () => {
      try {
        const markAsPaidResponse = await markAsPaid(driverAuthToken, jobId);
        expect(markAsPaidResponse.message).toBe("Success.");
      } catch (error) {
        console.log(error);
        expect(error).toBe(null);
      }
    });
  }

  // Driver gives the review and rating of the customer
  test("Give the Review and Rating as a [driver]", async () => {
    try {
      const reviewAndRatingResponse = await reviewAndRating(
        driverAuthToken,
        jobId
      );
      expect(reviewAndRatingResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Active Ride Details
  test("Active Ride Response", async () => {
    try {
      const activeRideResponse = await activeRide(customerAuthToken);
      expect(activeRideResponse.message).toBe("Success");
      expect(activeRideResponse.data[0].bookingId).toBe(jobId);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Ratable Attribute
  test("Ratable attribute", async () => {
    try {
      const ratableAttributeResponse = await ratableAttribute(
        customerAuthToken,
        jobId
      );
      expect(ratableAttributeResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Customer rating
  test("Customer rating", async () => {
    try {
      const customerRatingResponse = await customerRating(
        customerAuthToken,
        jobId
      );
      expect(customerRatingResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Make the driver offline
  test("Check driver availability and make him offline [driver]", async () => {
    try {
      const driverAvailabilityResponse = await driverAvailability(
        driverAuthToken,
        4,
        testEnv.VEHICLE_ID,
        testEnv.CITY_ID,
        testEnv.STORE_ID
      );

      expect(driverAvailabilityResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
