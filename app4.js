
document.getElementById('cvForm').addEventListener('submit',function(e){e.preventDefault();
var name=document.getElementById('cvName').value.trim(),email=document.getElementById('cvEmail').value.trim(),
country=document.getElementById('cvCountry').value,job=document.getElementById('cvJob').value.trim(),
message=document.getElementById('cvMessage').value.trim();
var subject='CV Application - '+job+' - '+country;
var body='Hello,\n\nI would like to apply for a job.\n\nFull Name: '+name+'\nEmail: '+email+'\nCountry: '+country+'\nJob Title: '+job+'\n\nMessage:\n'+message+'\n\nIMPORTANT: I have attached my CV file to this email.\n\nThank you.';
window.location.href='mailto:ghaziakhan0525@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});
