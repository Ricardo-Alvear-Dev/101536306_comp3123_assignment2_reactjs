export const createEmployee = async (employeeData) => {
  const response = await api.post("/emp/employees", employeeData);

  return response.data;
};

export const updateEmployee = async (id, employeeData) => {
  const response = await api.patch(`/emp/employees/${id}`, employeeData);

  return response.data;
};
