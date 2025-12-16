import ideasApi from "../services/ideasApi";

class IdeaForm
{
    constructor(ideaList)
    {
        //bên phải là tham số nhận được ở bên index
        //bên trái là thuộc tính đối tượng ideaform
        this._ideaList = ideaList;
        // bên trái là thằng quản lý danh sách idea mà form có thể gọi khi cần cập nhật UI
        this._formModal = document.getElementById('form-modal');
        this.render();
        this.addEventListeners();
    }

    render()
    {
        this._formModal.innerHTML = `
            <form id="idea-form">
                <div class="form-control">
                    <label for="username">Enter a Username</label>
                    <input type="text" name="userName" id="userName" />
                </div>
                <div class="form-control">
                    <label for="idea-text">What's Your Idea?</label>
                    <textarea name="text" id="idea-text"></textarea>
                </div>
                <div class="form-control">
                    <label for="tag">Tag</label>
                    <input type="text" name="tag" id="tag" />
                </div>
                <button class="btn" type="submit" id="submit">Submit</button>
            </form>
        `;
    }

    addEventListeners()
    {
        this._form = document.getElementById('idea-form');
        this._form.addEventListener('submit', this.handleSubmit.bind(this)); 
    }

    async handleSubmit(e) {
        e.preventDefault();
    
        const idea = {
            userName: this._form.elements.userName.value.trim(),
            text: this._form.elements.text.value.trim(),
            tag: this._form.elements.tag.value.trim()
        };
    
        const { userName } = idea;
    
        // validation userName
        if (!userName) {
            alert('Vui lòng nhập tên');
            return;
        }
    
        if (userName.length < 3) {
            alert('Tên phải có ít nhất 3 ký tự');
            return;
        }
    
        if (userName.length > 30) {
            alert('Tên không được dài quá 30 ký tự');
            return;
        }
    
        const nameRegex = /^[\p{L}0-9\s_]+$/u;
        if (!nameRegex.test(userName)) {
            alert('Username chỉ được chứa chữ, số, khoảng trắng và dấu gạch dưới');
            return;
        }
    
        try {
            const res = await ideasApi.createIdea(idea);
            const savedIdea = res.data.data;
    
            if (this._ideaList && savedIdea) {
                this._ideaList.addIdea(savedIdea);
            }
    
            const modal = document.getElementById('modal');
            if (modal) modal.style.display = 'none';
    
            this._form.reset();
        } catch (error) {
            console.error('Không thể tạo idea:', error.message);
            alert('Không thể gửi ý tưởng, hãy thử lại!');
        }
    }
    
}

export default IdeaForm;