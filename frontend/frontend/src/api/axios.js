import axios from "axios";

const adminUrl = "http://localhost:8008/v1";

export const adminLogin = async (data) => {
  try {
    const resp = await axios.post(
      `${adminUrl}/admin/login`,
      data
    );
console.log("adminUrl",resp);

    return resp.data;
  } catch (err) {
    console.log("adminLogin_error", err);

    return err.response?.data || {
      status: false,
      message: "Something went wrong",
    };
  }
};

export const employeeLists = ({ page, limit, search, department, status }) => {
    try{
  return axios.get(`${adminUrl}/employee/getEmployees`, {
    params: {
      page,
      limit,
      search,
      department,
      status,
    },
  });
    }
    catch(error){
        console.log("employeeLists_error", error);
    }

};

export const employeeAdd = async (data) => {
  try {
    const resp = await axios.post(
      `${adminUrl}/employee/employeeAdd`,
      data
    );

    return resp.data;
  } catch (err) {
    console.log("adminLogin_error", err);

    return err.response?.data || {
      status: false,
      message: "Something went wrong",
    };
  }
};

export const employeeEdit = async (data) => {
  try {
    const resp = await axios.post(
      `${adminUrl}/employee/employeeEdit`,
      data
    );

    return resp.data;
  } catch (err) {
    console.log("adminLogin_error", err);

    return err.response?.data || {
      status: false,
      message: "Something went wrong",
    };
  }
};

export const employeeDelete = async (data) => {
  try {
    const resp = await axios.post(
      `${adminUrl}/employee/employeeDelete`,
      data
    );

    return resp.data;
  } catch (err) {
    console.log("adminLogin_error", err);

    return err.response?.data || {
      status: false,
      message: "Something went wrong",
    };
  }
};