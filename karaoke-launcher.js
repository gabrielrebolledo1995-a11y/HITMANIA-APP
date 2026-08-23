(() => {
    try {
        const top=document.querySelector('.top>div:last-child');
        if(!top || document.getElementById('karaokeLaunch'))return;
        const b=document.createElement('button');
        b.id='karaokeLaunch';
        b.className='karaoke-launch';
        b.textContent='🎤 KARAOKE';
        b.onclick=() => location.href='karaoke.html';
        top.appendChild(b)
    } catch(e) {
        console.warn('Karaoke launcher', e)
    }
}
)();
