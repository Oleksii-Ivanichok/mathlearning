import axios from 'axios';

export const getMatrix3D = async (sectionId) => {
    //dataType: text
    const response = await axios.get(`/api/mathpar/servlet/matrix3d?section_number=` + sectionId)
    return response.data;
}

export const fetchMatrix3D = async (sectionId, matrixString) => {
    const response = await axios.post(`/api/mathpar/servlet/matrix3d?section_number=` + sectionId, "matrix=" + matrixString)
    return response.data;
}

export const fetchPlot3DImplicit = async (sectionId, taskString) => {
    const response = await axios.post(`/api/mathpar/plot3dimplicit`, {sectionId, task: taskString})
    return response.data;
}

export const fetchPlot3DExplicit = async (sectionId, taskString) => {
    const response = await axios.post(`/api/mathpar/plot3dexplicit`, {sectionId, task: taskString})
    return response.data;
}

export const fetchPlot3DParametric = async (sectionId, taskString) => {
    const response = await axios.post(`/api/mathpar/plot3dparametric`, {sectionId, task: taskString})
    return response.data;
}

export const fetchShowplots3d = async (sectionId, taskString) => {
    if (taskString.indexOf('\\intersection3D') >= 0) {
        taskString = taskString.replace('\\intersection3D', '\\showPlots3D');
    }
    const response = await axios.post(`/api/mathpar/showplots3d`, {sectionId, task: taskString})
    return response.data;
}
