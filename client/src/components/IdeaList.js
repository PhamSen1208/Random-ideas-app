import IdeasApi  from "../services/ideasApi";

class IdeaList {
    constructor() {
        this._ideaListEl = document.getElementById('idea-list');
        this._card = [];

        this._validTags = new Set();
        this._validTags.add('technology');
        this._validTags.add('software');
        this._validTags.add('business');
        this._validTags.add('education');
        this._validTags.add('health');
        this._validTags.add('inventions');
        this.getIdeas();
        this.render();
        this.addEventListener();

    }

    async getIdeas() {
        try {
            const res = await IdeasApi.getIdeas();
            this._card = res.data.data;
            this.render(); // render sau khi data sẵn sàng
        } catch(error) {
            console.log('Lỗi không thể kết nối', error.message);
            this._ideaListEl.innerHTML = `<p class="error">Không thể tải ý tưởng: ${error.message}</p>`;
        }
    }
    addEventListener()
    {
        this._ideaListEl.addEventListener('click', this.handleListClick.bind(this));
    }

    addIdea(idea)
    {
        this._card.unshift(idea);
        this.render();
    }

    getTagClass(tag) {
        tag = tag.toLowerCase();
        let tagClass = '';

        if(this._validTags.has(tag)) {
            tagClass = `tag-${tag}`;
        }
        else {
            tagClass = '';
        }
        return tagClass;
    }

    deleteIdea(id)
    {
        this._card = this._card.filter((idea) => idea._id !== id);
        this.render();
    }

    async handleListClick(e)
    {
        e.preventDefault();
        const deleteBtn = e.target.closest('.delete');
        if(!deleteBtn)
        {
            return;
        }

        const cardEl = e.target.closest('.card');
        const id = cardEl?.dataset.id;
        if(!id)
        {
            return;
        }

        const confirmDelete = window.confirm('Bạn có muốn chắc xóa card này ?');
        if(!confirmDelete)
        {
            return;
        }

        try
        {
            await IdeasApi.deleteIdea(id);
            this.deleteIdea(id);
        }
        catch(error)
        {
            console.error('Không thể xóa ý tưởng', error.message);
            alert('Không thể xóa, thử lại');
        }
    }

    render() {
        this._ideaListEl.innerHTML = this._card.map((idea) => 
        {
            const tagClass = this.getTagClass(idea.tag);
            return `
            <div class="card" data-id="${idea._id}">
                <button class="delete"><i class="fas fa-times"></i></button>
                <h3>
                    ${idea.text}
                </h3>
                <p class="tag ${tagClass}">${idea.tag.toUpperCase()}</p>
                <p>
                    Posted on <span class="date">${idea.date}</span> by
                    <span class="author">${idea.userName}</span>
                </p>
            </div>`;
        }).join('');
    }
}

export default IdeaList;