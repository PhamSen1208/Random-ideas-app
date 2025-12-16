import axios from 'axios';

class IdeaApi {
    constructor() {
        // Backend của bạn đang chạy ở port 8000
        this._apiUrl = 'http://localhost:8001/api/ideas';
    }
    //lấy danh sách ideas đã có
    getIdeas() {
        return axios.get(this._apiUrl);
    }
    createIdea(idea) {
        return axios.post(this._apiUrl, idea);
    }
    deleteIdea(id)
    {
        return axios.delete(`${this._apiUrl}/${id}`);
    }
}

export default new IdeaApi();