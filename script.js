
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
    if(minrepo && parseInt(minrepo)<0){
        return alert('Minimum repositories cannot be negative');
    }
    if(loc && loc.length<2){
        return alert('Please enter a valid location');
    }
    const minRepo = parseInt(minrepo);
    let query = username;
   
    if(minrepo!=''){
        query += ` repos:${minRepo}..*`;
    }
    if(loc!=''){
        query += ` location:${loc}`;
    }
    const url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=100`;
    try {
        const response = await fetch(url); 
        if (!response.ok) {
            throw new Error(alert(`HTTP error! status: ${response.status}`));
        }
        const data = await response.json();
        // console.log("Total matches:", data.total_count);
        // console.log("Results:", data.items);
        // console.log("API response:", data);
        const result=document.getElementById('results');
        result.innerHTML = '';
        if(data.items.length === 0){
            result.textContent = 'No users found.';
            return;
        }
        data.items.forEach(user => {
            const userDiv = document.createElement('div');
            userDiv.classList.add('user');
            const image=document.createElement('img');
            const name=document.createElement('h3');
            const link=document.createElement('a');
            image.src=user.avatar_url;
            image.alt=user.login;
            name.textContent=user.login;
            link.href=user.html_url;
            link.target='_blank';
            link.textContent='View Profile';
            userDiv.appendChild(image);
            userDiv.appendChild(name);
            userDiv.appendChild(link);
            result.appendChild(userDiv);
        });
    }
    catch {
        alert('Something went wrong. Please try again.');
    }
    
    
          
    
});




