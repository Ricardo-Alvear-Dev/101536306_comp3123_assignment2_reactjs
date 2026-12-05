import api from "./axios";

export const getEmployees = async () => {
  const response = await api.get("/emp/employees");

  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await api.get(`/emp/employees/${id}`);

  return response.data;
};

export const createEmployee = async (employeeData) => {
  const response = await api.post("/emp/employees", employeeData);

  return response.data;
};

export const updateEmployee = async (id, employeeData) => {
  const response = await api.patch(`/emp/employees/${id}`, employeeData);

  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await api.delete("/emp/employees", {
    params: {
      eid: id,
    },
  });

  return response.data;
};

export const searchEmployees = async ({ department, position }) => {
  const response = await api.get("/emp/employees/search", {
    params: {
      department: department || undefined,
      position: position || undefined,
    },
  });

  return response.data;
};
