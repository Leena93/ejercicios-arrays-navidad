const godofredo = {
    username: 'godofredo_23',
    bio: '',
    website: null,
    followers: 1280,
    isVerified: false,
    posts: [
        { id: 1, caption: 'Primer día en el máster 🤓 ', likes: 87 },
        { id: 2, caption: '', likes: 152 },
        { id: 3, caption: 'Domingo de paella', likes: 61 },
    ],
};
const rutofisio = {
    username: 'rutofisio.fit',
    bio: 'Entreno, como, repito 💪 ',
    website: 'https://rutofisio.fit',
    followers: 0,
    isVerified: true,
    posts: [],
};

function getUsernameText(profile) {
    let text = '@' + profile.username;

    if (profile.isVerified) {
        text = text + ' ✔';
    }

    return text;
}

function getUsernameText(profile) {
    if (profile.isVerified) {
        return '@' + profile.username + ' ✔';
    } else {
        return '@' + profile.username;
    }
}
// console.log(getUsernameText(godofredo));

function getBioText(profile) {
    if (profile.bio) {
        return profile.bio;
    } else {
        return 'Sin biografía';
    }
}

console.log(getBioText(godofredo));
console.log(getBioText(rutofisio));

function getWebsiteText(profile) {
    if (profile.website) {
        return profile.website;
    } else {
        return 'Sin enlace';
    }
}

console.log(getWebsiteText(godofredo));
console.log(getWebsiteText(rutofisio));

function getTotalLikes(profile) {
    let total = 0;
    profile.posts.forEach(function (post) {
        total = total + post.likes;
    });
    return 'El total de likes es: ' + total;
}

console.log(getTotalLikes(godofredo));
console.log(getTotalLikes(rutofisio));

function countPostsWithoutCaption(profile) {
    let acumulator = 0;
    profile.posts.forEach(function (post) {
        if (!post.caption) {
            acumulator = acumulator + 1;
        }
    });
}

console.log(countPostsWithoutCaption(godofredo));
console.log(countPostsWithoutCaption(rutofisio));

//este lo corregimos ayer con Samu