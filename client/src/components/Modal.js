class Modal
{
    constructor()
    {
        this._modal = document.getElementById('modal');
        this._modalBtn = document.getElementById('modal-btn');
        this.addEventListeners();
    }

    addEventListeners()
    {
        this._modalBtn.addEventListener('click',this.openForm.bind(this));
        window.addEventListener('click',this.outsideClick.bind(this));
    }

    openForm()
    {
        this._modal.style.display = 'block';
    }

    closeForm()
    {
        this._modal.style.display = 'none';
    }
    outsideClick(e)
    {
        if(e.target === this._modal)
        {
            this.closeForm();
        }
    }
    
}

export default Modal;
