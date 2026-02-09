exports.handler = async (event, context) => {
  // Mock Database Inventory
  const cars = [
    { id: 1, make: "Toyota", model: "Camry", price: 50 },
    { id: 2, make: "Tesla", model: "Model 3", price: 120 },
    { id: 3, make: "Ford", model: "Mustang", price: 95 },
    { id: 4, make: "Honda", model: "CR-V", price: 60 }
  ];

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cars)
  };
};