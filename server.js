const express = require('express');
const port = 5000;
const app = express();

const ideas = [
    {
        id: 1,
        text: 'Ứng dụng thông minh kiểm tra trí nhớ',
        tag: 'Technology',
        userName: 'Phạm Việt Đức',
        date: '2024-03-06',
    },
    {
        id: 2,
        text: 'Ứng dụng nghe đọc báo cho người già',
        tag: 'Technology',
        userName: 'Phạm Việt Đức',
        date: '2024-03-06',
    },
    {
        id: 3,
        text: 'Ứng dụng thông minh kiểm tra bệnh nhờ mô tả, hình ảnh,...',
        tag: 'Technology',
        userName: 'Phạm Việt Đức',
        date: '2024-03-06',
    },
];



app.get('/', (request, response) => {
    response.json({message: 'Welcome to Derry'});
});

app.get('/api/ideas', (request, response) => {
    response.json({success: true, data: ideas});
})

app.get('/api/ideas/:id', (request, response) => {
    const idea = ideas.find((idea) => idea.id === +request.params.id);

    if(!idea)
    {
        return response.status(404).json({success: false, error: 'Resource not found'});
    }
    response.json({ success: true, data: idea });
});


app.listen(port, () => console.log(`Server đang chạy ở ${port}`));