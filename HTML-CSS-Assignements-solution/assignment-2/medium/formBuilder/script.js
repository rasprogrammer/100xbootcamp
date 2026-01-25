let formData = [];

const layoutTable = document.querySelector('#layoutTable tbody');
const previewLayout = document.getElementById('previewLayout');
const addfield = document.getElementById('addfield');

function loadLayoutForm() {
    let html = "";
    formData.forEach(element => {
        const row = `<tr>
                        <td>${element.fieldname}</td>
                        <td>${element.fieldtype}</td>
                        <td>${element.placeholder}</td>
                        <td>
                            <span class='editField' data-id=${element.id}>Edit</span> |
                            <span class='deleteField' data-id=${element.id}>Delete</span>
                        </td>
                    </tr>`;
        html += row;
    })
    layoutTable.innerHTML = html;
}

function getFieldInFormData(id) {
    return formData.find(element => element.id == id);
}

function deleteFieldInFormData(id) {
    formData = formData.filter(element => element.id != id);
}

addfield.addEventListener('click', () => {
    const fieldtype = document.getElementById('fieldtype').value;
    const fieldname = document.getElementById('fieldname').value;
    const fieldid = document.getElementById('fieldid').value;

    if (fieldtype != "" && fieldname != "") {
        if (addfield.innerText === 'Update') {
            // Update field
            const index = formData.findIndex(element => element.id == fieldid);
            if (index != -1) {
                formData[index].fieldname = fieldname;
                formData[index].fieldtype = fieldtype;
                formData[index].placeholder = fieldname;
            }

            // Reset 
            addfield.innerText = 'Add Field';
            document.getElementById('fieldid').value = '';
        } else {
            // Add field
            const randomId = Math.floor(Math.random()*100000000);
            const row = {
                id: randomId,
                fieldname: fieldname,
                fieldtype: fieldtype,
                placeholder: fieldname,
                value: ""
            };
            formData.push(row);
        }
    }

    loadLayoutForm();
    loadPreviewForm();
});

layoutTable.addEventListener('click', (e) => {
    // Edit Field
    if (e.target.classList.contains('editField')) {
        const id = e.target.getAttribute('data-id');
        const fieldData = getFieldInFormData(id);
        
        if (fieldData) {
            document.getElementById('fieldname').value = fieldData.fieldname;
            document.getElementById('fieldtype').value = fieldData.fieldtype;
            document.getElementById('fieldid').value = id;

            addfield.innerText = 'Update';
        }
    }

    // Delete Field
    if (e.target.classList.contains('deleteField')) {
        const id = e.target.getAttribute('data-id');
        deleteFieldInFormData(id);
        loadLayoutForm();
        loadPreviewForm();
    }
})

function loadPreviewForm() {
    let html = "";
    formData.forEach(element => {
        const row = `<div class="form-group">
                        <label for="${element.fieldname}">${element.fieldname}</label>
                        <input type="${element.fieldtype}" placeholder="${element.placeholder}" id="${element.fieldname}">
                    </div>`;
        html += row;
    });

    previewLayout.innerHTML = html;
}

function loadPreviewFormCode() {
    const html = previewLayout.innerHTML.trim();
    previewLayout.innerText = html;
}


// Toggle (preview / code)
const previewButton = document.getElementById('previewButton');
const codeButton = document.getElementById('codeButton');

codeButton.addEventListener('click', () => {
    if (codeButton.classList.contains('active')) return;
    loadPreviewFormCode();
    previewButton.classList.remove('active');
    codeButton.classList.add('active');
});

previewButton.addEventListener('click', () => {
    loadPreviewForm();
    codeButton.classList.remove('active');
    previewButton.classList.add('active');
});