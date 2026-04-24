const https = require('https');
const fs = require('fs');
const path = require('path');

const logos = {
  'python.png': 'https://raw.githubusercontent.com/github/explore/main/topics/python/python.png',
  'nextjs.png': 'https://raw.githubusercontent.com/github/explore/main/topics/nextjs/nextjs.png',
  'supabase.png': 'https://raw.githubusercontent.com/github/explore/main/topics/supabase/supabase.png',
  'aws.png': 'https://raw.githubusercontent.com/github/explore/main/topics/aws/aws.png',
  'docker.png': 'https://raw.githubusercontent.com/github/explore/main/topics/docker/docker.png',
  'pytorch.png': 'https://raw.githubusercontent.com/github/explore/main/topics/pytorch/pytorch.png',
  'cpp.png': 'https://raw.githubusercontent.com/github/explore/main/topics/cpp/cpp.png',
  'openai.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/512px-ChatGPT_logo.svg.png'
};

Object.entries(logos).forEach(([filename, url]) => {
  const download = (dlUrl) => {
    https.get(dlUrl, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location);
      } else if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(path.join('public/images', filename)));
        console.log('Downloaded', filename);
      } else {
        console.log('Failed', filename, res.statusCode);
      }
    }).on('error', (e) => console.error(e));
  };
  download(url);
});
