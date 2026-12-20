

// Food Rescue - Donation Storage

function saveDonation(donation) {

    try {

        let donations = JSON.parse(
            localStorage.getItem("foodDonations") || "[]"
        );

        if (!Array.isArray(donations)) {
            donations = [];
        }

        donation.quantity = Number(donation.quantity);
        donation.people = Number(donation.people);

        donation.id = Date.now();
        donation.status = "Pending";

        donations.push(donation);

        localStorage.setItem(
            "foodDonations",
            JSON.stringify(donations)
        );

        return true;

    } catch (error) {

        console.error("Donation saving error:", error);
        return false;

    }
}
