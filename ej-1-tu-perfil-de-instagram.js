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
bio: 'Entreno, como, repito 💪',
website: 'https://rutofisio.fit',
followers: 0,
isVerified: true,
posts: [],
};

// getUsernameText(profile) : 
function getUsernameText(profile) {
  const withAtSign = ['@', profile.username];

  if (profile.isVerified) {
    withAtSign.push(' ✓');
  }

  let result = '';
  for (const partName of withAtSign) {
    result += partName;
  }

  return result;
}
console.log(getUsernameText(godofredo));
console.log(getUsernameText(rutofisio));
// getBioText(profile) :
function getBioText(profile) {
    return profile.bio || 'Sin biografía';
}
console.log(getBioText(godofredo));
console.log(getBioText(rutofisio));
// getWebsiteText(profile) :
function getWebsiteText(profile) {
    return profile.website || 'Sin enlace';
}
console.log(getWebsiteText(godofredo));
console.log(getWebsiteText(rutofisio));
// getTotalLikes(profile) :
function getTotalLikes(profile) {
    let total = 0;
    for (const post of profile.posts) {
        total += post.likes;
    }
    return total;
}
console.log(getTotalLikes(godofredo));
console.log(getTotalLikes(rutofisio));
// countPostsWithoutCaption(profile) :
function postsWithoutCaption(profile) {
    let count = 0;
    for (const post of profile.posts) {
        if (post.caption === '') {
            count = count +1;
        }
    }
    return count;
}
console.log(postsWithoutCaption(godofredo));
console.log(postsWithoutCaption(rutofisio));