import './bootstrap';
import grapesjs from 'grapesjs';
import newsletter from 'grapesjs-preset-newsletter';
import 'grapesjs/dist/css/grapes.min.css';

document.addEventListener('DOMContentLoaded', () => {
    const editor = grapesjs.init({
        container: '#gjs',
        fromElement: false,
        height: '100vh',
        plugins: [newsletter],
        pluginsOpts: {
            newsletter: {
                modalLabelImport: 'Paste your HTML here',
                modalLabelExport: 'Export HTML'
            }
        }
    });

    // Add Save Button
    editor.Panels.addButton('options', [{
        id: 'save-template',
        className: 'fa fa-save',
        command: 'save-template',
        attributes: { title: 'Save Template' }
    }]);

    // Create the save command
    editor.Commands.add('save-template', {
        run(editor, sender) {
            sender && sender.set('active', false);

            // Get HTML and CSS
            const html = editor.getHtml();
            const css = editor.getCss();

            // Send to Laravel via POST
            fetch('/builder/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                },
                body: JSON.stringify({ html, css })
            })
            .then(response => response.json())
            .then(data => alert('Template Saved Successfully!'))
            .catch(err => console.error(err));
        }
    });
});
