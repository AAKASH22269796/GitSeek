
const form=document.getElementById('search-form');
form.addEventListener('submit',async (e) => {
    const username=document.getElementById('username').value.trim();
    const loc=document.getElementById('location').value.trim();
    const minrepo=document.getElementById('minrepo').value.trim();

    e.preventDefault();
    if(!username){
        return alert('Please enter a valid username');
    }
    if(minrepo && isNaN(minrepo)){
        return alert('Please enter a valid number for minimum repositories');
    }
    const innumber=Number(minrepo);
    if(minrepo && !Number.isInteger(innumber)){
        return alert('Please enter a valid integer for minimum repositories');
    }
    if(minrepo && innumber<0){
        return alert('Minimum repositories cannot be negative');
    }
    if(loc && loc.length<2){
        return alert('Please enter a valid location');
    }
    let query = username;
   
    if(minrepo!=''){
        query += ` repos:${innumber}..*`;
    }
    if(loc!=''){
        query += ` location:${loc}`;
    }
    const result=document.getElementById('results');
    result.innerHTML = '';
    const loading = document.getElementById('loading');
    loading.textContent = 'Searching...';
    const url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=100`;
    try {
        const response = await fetch(url); 
        if (!response.ok) {
            throw new Error (`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();     
        if(data.items.length === 0){
            result.textContent = 'No users found.';
            return;
        }
        for(const user of data.items){
            const profileResponse = await fetch(`https://api.github.com/users/${user.login}`);
            console.log("Status:", profileResponse.status);
            console.log("Remaining requests:", profileResponse.headers.get('X-RateLimit-Remaining'));
            console.log("Rate limit reset:", profileResponse.headers.get('X-RateLimit-Reset'));
            console.log("Error:", await profileResponse.clone().text());

            if (!profileResponse.ok) {
                throw new Error(`Profile request failed: ${profileResponse.status}`);
            }
            const profile = await profileResponse.json();
            const userDiv = document.createElement('div');
            userDiv.classList.add('user');
            const image=document.createElement('img');
            const name=document.createElement('h3');
            const link=document.createElement('a');
            const repos=document.createElement('p');
            repos.textContent=`Public Repositories: ${profile.public_repos}`;
            
            image.src=user.avatar_url;
            image.alt=user.login;
            name.textContent=user.login;
            
            link.href=user.html_url;
            link.target='_blank';
            link.rel='noopener noreferrer';
            link.textContent='View Profile';
            userDiv.appendChild(image);
            userDiv.appendChild(name);
            userDiv.appendChild(repos);
            userDiv.appendChild(link);
            result.appendChild(userDiv);
        }
    }
    catch (error){
        console.error('Error fetching data:', error);
        alert(`Something went wrong. Please try again.${error.message}`);
    }
    finally {
        loading.textContent = '';
    }
});




