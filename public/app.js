const carList = document.getElementById('car-list');
const modal = document.getElementById('booking-modal');
const form = document.getElementById('booking-form');
const cancelBtn = document.getElementById('cancel-btn');
const addCarForm = document.getElementById('add-car-form');

// 1. Fetch Cars from Backend
async function loadCars() {
  try {
    // Netlify Functions are exposed at /.netlify/functions/
    const response = await fetch('/.netlify/functions/get-cars');
    if (!response.ok) {
      throw new Error(`Failed to load inventory: ${response.statusText}`);
    }
    const cars = await response.json();

    carList.innerHTML = cars.map(car => `
            <div class="car-card">
                <h3>${car.make} ${car.model}</h3>
                <p class="price">$${car.price}/day</p>
                <button onclick="openBooking('${car._id || car.id}', '${car.make} ${car.model}')">
                    Book Now
                </button>
            </div>
        `).join('');
  } catch (error) {
    carList.innerHTML = '<p>Error loading cars. Please try again later.</p>';
    console.error(error);
  }
}

// 2. Modal Logic
window.openBooking = (id, name) => {
  document.getElementById('car-id').value = id;
  document.getElementById('modal-car-name').innerText = name;
  modal.showModal();
};

cancelBtn.addEventListener('click', () => modal.close());

// 3. Handle Booking Submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch('/.netlify/functions/book-car', {
      method: 'POST',
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok) {
      alert(result.message || 'Booking Confirmed!');
      modal.close();
      form.reset();
    } else {
      alert(result.message || 'Booking failed.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('An error occurred.');
  }
});

// 4. Handle Add Car Submission
if (addCarForm) {
  addCarForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(addCarForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/.netlify/functions/add-car', {
        method: 'POST',
        body: JSON.stringify(data)
      });

      if (response.ok) {
        alert('Car added successfully!');
        document.getElementById('add-car-modal').close();
        addCarForm.reset();
        loadCars(); // Refresh the list
      } else {
        alert('Failed to add car.');
      }
    } catch (error) {
      console.error('Error adding car:', error);
    }
  });
}

// Initialize
loadCars();