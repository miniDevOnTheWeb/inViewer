// LocalStorage
export const deleteFromLocal = () => {
  localStorage.removeItem('email');
  localStorage.removeItem('registerEmail');
  localStorage.removeItem('code');
  localStorage.removeItem('registerCode');
};

// Base URL del backend
// La variable de entorno se inyecta en la compilación de React
// En tu archivo docker-compose.yml la definimos como REACT_APP_API_URL

// Endpoints del backend
export const getSkillsApi = `http://localhost:3000/getSkills`;
export const getUserSkillsApi = `http://localhost:3000/getUserSkills`;
export const getSolicitudesByWorkApi = `http://localhost:3000/getSolicitudesByWork`;
export const sendSolicitudeApi = `http://localhost:3000/sendSolicitude`;
export const getJobsApi = `http://localhost:3000/getJobs`;
export const getMySolicitudesApi = `http://localhost:3000/getMySolicitudes`;
export const getSolicitudesApi = `http://localhost:3000/getSolicitudes`;
export const registerApi = `http://localhost:3000/register`;
export const publishJobApi = `http://localhost:3000/publishJob`;
export const loginApi = `http://localhost:3000/login`;
export const removeSkillApi = `http://localhost:3000/removeSkill`;
export const addSkillApi = `http://localhost:3000/addSkill`;
export const logoutApi = `http://localhost:3000/logout`;
export const removeSolicitudeApi = `http://localhost:3000/removeSolicitude`;
export const getJobsBySearchApi = `http://localhost:3000/getJobsBySearch`;
export const getJobsByUserApi = `http://localhost:3000/getJobsByUser`;
export const verifyTokenApi = `http://localhost:3000/verifyToken`;
export const getUserApi = `http://localhost:3000/getUser`;
export const receiveCodeApi = `http://localhost:3000/receiveCode`;
export const receiveEmailCodeApi = `http://localhost:3000/receiveEmailCode`;
export const verifyEmailCodeApi = `http://localhost:3000/verifyEmailCode`;
export const verifyCodeApi = `http://localhost:3000/verifyCode`;
export const removeJobApi = `http://localhost:3000/removeJob`;
export const resetPasswordApi = `http://localhost:3000/resetPassword`;
export const searchSkillsApi = `http://localhost:3000/searchSkills`;
export const updateProfileApi = `http://localhost:3000/updateProfile`;
