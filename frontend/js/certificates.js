document.addEventListener('DOMContentLoaded', function () {
    const statusContainer = document.getElementById('statusContainer');
    const certificateViewer = document.getElementById('certificateViewer');
    const certificates = [
        { issuer: 'IBM', file: 'ibm/Data Analysis with Python.pdf' },
        { issuer: 'IBM', file: 'ibm/Data Visualization with Python.pdf' },
        { issuer: 'IBM', file: 'ibm/Introduction to Data Concepts certificate.pdf' },
        { issuer: 'IBM', file: 'ibm/Python 101 for Data Science.pdf' },
        { issuer: 'IBM', file: 'ibm/big data engineer.pdf' },
        { issuer: 'Infosys', file: 'infosys/ds1.pdf' },
        { issuer: 'Infosys', file: 'infosys/ds2.pdf' },
        { issuer: 'Infosys', file: 'infosys/oop.pdf' },
        { issuer: 'Samatrix', file: 'samatrix/DATA ANALYSIS USING PYTHON.pdf' },
        { issuer: 'Samatrix', file: 'samatrix/FOUNDATION TO AI DATA SCIENCE & ANALYTICS.pdf' },
        { issuer: 'Samatrix', file: 'samatrix/Foundation to AI Data Science & Data Analytics.pdf' },
        { issuer: 'Samatrix', file: 'samatrix/R PROGRAMMING FOR DATA SCIENCE.pdf' },
        { issuer: 'Samatrix', file: 'samatrix/STATISTICS USING PYTHON.pdf' }
    ];
    const requestedIssuer = document.body.dataset.certificateIssuer ||
        new URLSearchParams(window.location.search).get('certificate');
    const issuerFilter = requestedIssuer
        ? certificates.find(({ issuer }) => issuer.toLowerCase() === requestedIssuer.toLowerCase())?.issuer
        : null;
    const visibleCertificates = certificates.filter(({ issuer }) =>
        issuerFilter ? issuer === issuerFilter : issuer !== 'Infosys'
    );
    if (requestedIssuer && !issuerFilter) {
        statusContainer.textContent = `No certificates found for "${requestedIssuer}".`;
        return;
    }

    certificateViewer.classList.add('certificate-groups');
    const issuerGroups = new Map();
    visibleCertificates.forEach((certificate) => {
        if (!issuerGroups.has(certificate.issuer)) {
            const section = document.createElement('section');
            section.className = 'certificate-group';

            const grid = document.createElement('div');
            grid.className = 'certificate-viewer';
            const heading = document.createElement('h3');
            heading.className = 'certificate-group-title';
            heading.textContent = `${certificate.issuer} CERTIFICATES`;
            section.appendChild(heading);
            section.appendChild(grid);
            certificateViewer.appendChild(section);
            issuerGroups.set(certificate.issuer, grid);
        }

        const { issuer, file } = certificate;
        const title = file.split('/').pop().replace(/\.pdf$/i, '');
        const fileUrl = `certificate/${file.split('/').map(encodeURIComponent).join('/')}`;
        const card = document.createElement('div');
        card.className = 'cert-icon-container';

        const link = document.createElement('a');
        link.className = 'cert-thumbnail-link';
        link.href = fileUrl;
        link.target = '_blank';
        link.rel = 'noopener';
        link.setAttribute('aria-label', `Open ${title} certificate from ${issuer} in a new tab`);
        link.innerHTML = '<span class="cert-file-icon" aria-hidden="true">📄</span><span class="cert-file-type">PDF CERTIFICATE</span>';

        const label = document.createElement('div');
        label.className = 'cert-label';
        label.textContent = title;

        card.append(link, label);
        issuerGroups.get(issuer).appendChild(card);
    });
    statusContainer.style.display = 'none';
    certificateViewer.style.display = 'flex';
});
