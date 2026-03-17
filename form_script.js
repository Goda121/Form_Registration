document.addEventListener('DOMContentLoaded', () => {
    const addEmailBtn = document.getElementById('addEmailBtn');
    const emailsContainer = document.getElementById('emailsContainer');
    const addPhoneBtn = document.getElementById('addPhoneBtn');
    const phonesContainer = document.getElementById('phonesContainer');
    const addCourseBtn = document.getElementById('addCourseBtn');
    const coursesContainer = document.getElementById('coursesContainer');
    const studentForm = document.getElementById('studentForm');
   
    // Dynamic fields helper
    const createDynamicEntry = (container, className, inputHtml) => {
        const entry = document.createElement('div');
        entry.className = className;
        entry.style.animation = 'fadeIn 0.3s ease-in-out';
        entry.innerHTML = `
            <button type="button" class="remove-entry-btn" title="Remove">&times;</button>
            ${inputHtml}
        `;
        container.appendChild(entry);
        entry.querySelector('.remove-entry-btn').addEventListener('click', () => entry.remove());
    };

    // Add Email
    addEmailBtn.addEventListener('click', () => {
        const count = emailsContainer.querySelectorAll('.email-entry').length + 1;
        createDynamicEntry(emailsContainer, 'email-entry', `
            <div class="input-group">
                <label>Email ${count}:</label>
                <input type="email" name="studentEmail[]" required placeholder="another-email@mail.com">
            </div>
        `);
    });

    // Add Phone
    addPhoneBtn.addEventListener('click', () => {
        const count = phonesContainer.querySelectorAll('.phone-entry').length + 1;
        createDynamicEntry(phonesContainer, 'phone-entry', `
            <div class="input-group">
                <label>Phone Number ${count}:</label>
                <input type="tel" name="studentPhone[]" required placeholder="another-phone">
            </div>
        `);
    });

    // Add Course
    addCourseBtn.addEventListener('click', () => {
        const count = coursesContainer.querySelectorAll('.course-entry').length + 1;
        createDynamicEntry(coursesContainer, 'course-entry', `
            <div class="input-group">
                <label>Course Name ${count}:</label>
                <input type="text" name="courseName[]" required>
            </div>
            <div class="input-group">
                <label>Verified Hours ${count}:</label>
                <input type="number" name="courseHours[]" required min="1">
            </div>
        `);
    });

    studentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const studentLevelSelect = document.getElementById('studentLevel');
        const studentLevel = studentLevelSelect.value;
        
        if (!studentLevel) {
            alert('Please select a level');
            return;
        }

        const studentName = document.getElementById('studentName').value;
        const studentCode = document.getElementById('studentCode').value;
        
        // Use FormData for more robust multi-value capture
        const formData = new FormData(studentForm);
        
        const emails = formData.getAll('studentEmail[]')
                            .map(v => v.trim())
                            .filter(val => val !== '');
                            
        const phones = formData.getAll('studentPhone[]')
                            .map(v => v.trim())
                            .filter(val => val !== '');
                            
        const courseNames = formData.getAll('courseName[]');
        const courseHours = formData.getAll('courseHours[]');

        const courses = courseNames.map((name, index) => ({ 
            name: name.trim(), 
            hours: courseHours[index] 
        })).filter(c => c.name !== '');

        const submissionData = {
            studentLevel: studentLevel,
            studentName: studentName,
            studentCode: studentCode,
            emails: emails,
            phones: phones,
            courses: courses,
            timestamp: new Date().toLocaleString()
        };

        // Save to localStorage
        const existingSubmissions = JSON.parse(localStorage.getItem('studentSubmissions') || '[]');
        existingSubmissions.push(submissionData);
        localStorage.setItem('studentSubmissions', JSON.stringify(existingSubmissions));

        // Show success UI
        const successMsg = document.getElementById('successMessage');
        successMsg.style.display = 'block';
        successMsg.innerHTML = `Data saved successfully for <strong>${studentLevel}</strong>!`;
        
        // Clear form and dynamic fields
        studentForm.reset();
        ['.course-entry', '.email-entry', '.phone-entry'].forEach(selector => {
            const extras = document.querySelectorAll(`${selector}:not(:first-child)`);
            extras.forEach(e => e.remove());
        });

        setTimeout(() => successMsg.style.display = 'none', 5000);
        console.log('Submission saved:', submissionData);
    });
});
