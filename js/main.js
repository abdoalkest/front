
function toggleSection(buttonId, sectionId, activeClass) {
  const button = document.getElementById(buttonId);
  const section = document.getElementById(sectionId);

  button.addEventListener('click', () => {
    section.classList.toggle(activeClass);

    if (section.classList.contains(activeClass)) {
      button.textContent = "See More";
    } else {
      button.textContent = "Show Less";
    }
  });
}

toggleSection('Property_Purchases_buttn', 'Property_Purchases_see_more', 'Property_Purchases_active');

toggleSection('Property_Rentals_buttn', 'Property_Rentals_see_more', 'Property_Rentals_active');

toggleSection('Hotel_buttn', 'Hotel_see_more', 'Hotel_active');

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
  } else {
    alert('Form submitted successfully!');
    form.reset(); 
    form.classList.remove('was-validated'); 
  }
});



let properties = [
  {
    title: "Apartment for sale in Hadayek Al-Ahram",
    price: 5500000,
    rentType: "For Sale (No Installments)",
    location: "Al-Ahram",
    fullAddress: "Hadayek Al-Ahram, Area C",
    area: 170,
    floor: 3,
    rooms: 4,
    bathrooms: 2,
    bedrooms: 3,
    livingRooms: 1,
    familyType: "Family",
    facing: "North",
    elevator: true,
    parking: false,
    security: true,
    garden: false,
    furnished: false,
    description: `Apartment for sale with large spaces in Hadayek Al-Ahram 🏡 
Directly from the owner, no brokers. A great deal apartment in a prime location, near Monqra Gate 📍
Reception with porcelain floors, balcony and aluminum windows. Nice finishing, ready to move in.`
  },
  {
    title: formData.get('title'),
    price: formData.get('price'),
    rentType: formData.get('rentType'),
    location: formData.get('location'),
    fullAddress: formData.get('fullAddress'),
    area: formData.get('area'),
    floor: formData.get('floor'),
    rooms: formData.get('rooms'),
    bathrooms: formData.get('bathrooms'),
    bedrooms: formData.get('bedrooms'),
    livingRooms: formData.get('livingRooms'),
    familyType: formData.get('familyType'),
    facing: formData.get('facing'),
    elevator: formData.get('elevator') === 'on',
    parking: formData.get('parking') === 'on',
    security: formData.get('security') === 'on',
    garden: formData.get('garden') === 'on',
    furnished: formData.get('furnished') === 'on',
    description: formData.get('description'),
    file: formElements[19].files[0] ? formElements[19].files[0].name : ''
  }
];
const formElements = propertyForm.elements;
  const newProperty = {
    title: formElements[0].value,
    price: formElements[1].value,
    rentType: formElements[2].value,
    location: formElements[3].value,
    fullAddress: formElements[4].value,
    area: formElements[5].value,
    floor: formElements[6].value,
    rooms: formElements[7].value,
    bathrooms: formElements[8].value,
    bedrooms: formElements[9].value,
    livingRooms: formElements[10].value,
    familyType: formElements[11].value,
    facing: formElements[12].value,
    elevator: formElements[13].checked,
    parking: formElements[14].checked,
    security: formElements[15].checked,
    garden: formElements[16].checked,
    furnished: formElements[17].checked,
    description: formElements[18].value,
    file: formElements[19].files[0] ? formElements[19].files[0].name : ''
  };

