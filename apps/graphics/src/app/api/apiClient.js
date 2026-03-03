import axios from "axios";

export const sumbitToCalc = async (body) => {
    const response = await axios.post(`/api/mathpar/calc`, body)
    return response.data;
}

export const spaceMemory = async () => {
    const response = await axios.post(`/api/mathpar/space-memory`)
    return response.data;
}
