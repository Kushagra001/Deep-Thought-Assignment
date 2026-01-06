const projectData = {
    "_id": { "$oid": "63b64dc9e3b230ebb60a495d" },
    "_key": "topic:2085",
    "category": "Course",
    "title": "Technical Project Management",
    "tasks": [
        {
            "task_id": 18882,
            "task_title": "Explore the world of management",
            "task_description": "As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
            "assets": [
                {
                    "asset_id": 18883,
                    "asset_title": "Technical Project Management",
                    "asset_description": "Story of Alignment Scope of Agility Specific Accountable Staggering Approach",
                    "asset_content": "https://www.youtube.com/embed/TiMRwri1xJ8",
                    "asset_type": "display_asset",
                    "asset_content_type": "video"
                },
                {
                    "asset_id": 18884,
                    "asset_title": "Threadbuild",
                    "asset_description": "Watch the video and threadbuild, and jot out key threads while watching the video",
                    "asset_content": " ",
                    "asset_type": "input_asset",
                    "asset_content_type": "threadbuilder"
                },
                {
                    "asset_id": 18885,
                    "asset_title": "Structure your pointers",
                    "asset_description": "Write a 300-400 word article from your thread . Publish your understanding and showcase your understanding to the entire world",
                    "asset_content": " ",
                    "asset_type": "input_asset",
                    "asset_content_type": "article"
                },
                {
                    "asset_id": 18886,
                    "asset_title": "4SA Method",
                    "asset_description": "To Explore more read more",
                    "asset_content": "https://dt-learning-platform-assets.s3.ap-south-1.amazonaws.com/xml/4sa_method.xml",
                    "asset_type": "display_asset",
                    "asset_content_type": "article"
                }
            ]
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    
    const task = projectData.tasks[0];
    document.querySelector('.project-title').textContent = projectData.title;
    document.querySelector('.project-meta h2').textContent = task.task_title;
    document.querySelector('.project-meta p').innerHTML = task.task_description;

    const jbList = document.getElementById('jb-list');
    const taskLi = document.createElement('li');
    taskLi.textContent = task.task_title;
    
    const assetUl = document.createElement('ul');
    task.assets.forEach(asset => {
        const li = document.createElement('li');
        li.textContent = asset.asset_title;
        assetUl.appendChild(li);
    });
    taskLi.appendChild(assetUl);
    jbList.appendChild(taskLi);

    const grid = document.getElementById('assets-grid');
    task.assets.forEach(asset => {
        const card = createAssetCard(asset);
        grid.appendChild(card);
    });

    const jb = document.getElementById('journey-board');
    const toggleBtn = document.getElementById('jb-toggle-arrow');
    
    toggleBtn.addEventListener('click', () => {
        jb.classList.toggle('collapsed');
        jb.classList.toggle('expanded');
    });
});

function createAssetCard(asset) {
    const card = document.createElement('div');
    card.className = 'asset-card';

    const header = document.createElement('div');
    header.className = 'asset-header';
    header.innerHTML = `
        <span class="asset-title">${asset.asset_title}</span>
        <span class="info-icon">i</span>
    `;

    const desc = document.createElement('div');
    desc.className = 'asset-description';
    desc.innerHTML = `
        <div class="desc-header" style="cursor: pointer;">
             <span class="desc-name"><strong>Description:</strong> ${asset.asset_description}</span>
             <i class="fa-solid fa-chevron-down desc-toggle-icon"></i>
        </div>
        <div class="desc-text">
            <p><strong>Description:</strong> ${asset.asset_description}</p>
        </div>
    `;

    const descHeader = desc.querySelector('.desc-header');
    const descText = desc.querySelector('.desc-text');
    const toggleIcon = desc.querySelector('.desc-toggle-icon');

    descHeader.addEventListener('click', () => {
        descText.classList.toggle('show');
        if (descText.classList.contains('show')) {
            toggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
        } else {
            toggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
        }
    });

    const body = document.createElement('div');
    body.className = 'asset-content-body';

    if (asset.asset_content_type === 'video') {
         body.className += ' video-container';
         body.innerHTML = `<iframe src="${asset.asset_content}" allowfullscreen></iframe>`;
    } 
    else if (asset.asset_content_type === 'threadbuilder') {
        body.innerHTML = `
            <div class="thread-section">
                <div class="thread-header">
                    <i class="fa-solid fa-chevron-up"></i>
                    <span>Thread A</span>
                </div>
                <div class="thread-inputs">
                    <div class="input-group">
                        <label>Sub thread 1</label>
                        <textarea placeholder="Enter Text Here"></textarea>
                    </div>
                    <div class="input-group">
                        <label>Sub Interpretation 1</label>
                        <textarea placeholder="Enter Text Here"></textarea>
                    </div>
                </div>
                <div class="thread-actions">
                     <button class="icon-btn"><i class="fa-solid fa-lightbulb"></i></button>
                     <button class="icon-btn"><i class="fa-solid fa-message"></i></button>
                     <button class="icon-btn"><i class="fa-solid fa-question"></i></button>
                     <button class="icon-btn"><i class="fa-solid fa-leaf"></i></button>
                     <span style="margin-left:auto;">
                         <select style="padding: 5px; border-radius:5px; border:1px solid #ccc;"><option>Select Category</option></select>
                         <select style="padding: 5px; border-radius:5px; border:1px solid #ccc;"><option>Select Process</option></select>
                     </span>
                </div>
                <button class="sub-thread-btn">+ Sub-thread</button>

                <div class="input-group" style="margin-top: 15px; width: 100%;">
                    <label>Summary for Thread A</label>
                    <textarea placeholder="Enter Text Here"></textarea>
                </div>
            </div>
        `;
    }
    else if (asset.asset_content_type === 'article') {
        if (asset.asset_title.includes('Structure')) {
             body.innerHTML = `
                <div class="editor-wrapper">
                    <div class="input-group" style="margin-bottom: 20px;">
                        <label>Title</label>
                        <input type="text" class="title-input" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
                    </div>
                    <div class="input-group">
                        <label>Content</label>
                        <div class="editor-container">
                            <div class="editor-toolbar">
                                 <span>File</span> <span>Edit</span> <span>View</span> <span>Insert</span> <span>Format</span> <span>Tools</span> <span>Table</span> <span>Help</span>
                            </div>
                            <div style="padding: 10px; color: #aaa;">Paragraph</div>
                        </div>
                    </div>
                </div>
             `;
        } else {
             body.innerHTML = `
                <div class="article-section">
                    <div class="article-section-header">
                        <span>Introduction</span>
                        <i class="fa-solid fa-chevron-up"></i>
                    </div>
                    <div class="article-content">
                        <p>The 4SA Method, How to bring a idea into progress?<br>
                        </p>
                        <a href="#" style="color: #666; font-size: 12px; display: block; text-align: right; margin-top: 5px;">See More</a>
                    </div>
                </div>
                <div class="article-section">
                    <div class="article-section-header">
                        <span>Thread A</span>
                        <i class="fa-solid fa-chevron-up"></i>
                    </div>
                    <div class="article-content">
                        <p>How are you going to develop your strategy? Which method are you going to use to develop a strategy? What if the project is lengthy?<br>
                        </p>
                        <a href="#" style="color: #666; font-size: 12px; display: block; text-align: right; margin-top: 5px;">See More</a>
                    </div>
                </div>
                 <div class="article-section" style="border: 1px solid #ccc; padding: 10px; margin-top: 20px;">
                    <h4 style="margin-bottom: 5px;">Example 1</h4>
                    <p style="font-size: 14px;">You have a concept; how will you put it into progress?</p>
                </div>
             `;
        }
    }

    card.appendChild(header);
    card.appendChild(desc);
    card.appendChild(body);

    return card;
}
