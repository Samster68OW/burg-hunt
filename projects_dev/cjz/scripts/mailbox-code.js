// Mailbox Code



// Example
    // input = {
        // author: `Samster68`,
        // message: `Thank you for playing!`
    // }



function sendMail(input) {

    player.mailbox.push({
        author: input.author,
        message: input.message,
        messageRead: false
    });

};



function generateMailboxPage() {

    

};