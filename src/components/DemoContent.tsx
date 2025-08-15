import React from 'react'

export const getDemoContent = () => `
  <div data-type="page-header">LEGAL DOCUMENT - CONFIDENTIAL</div>
  <h1>CONTRACT AGREEMENT</h1>
  <p><strong>Contract Number:</strong> CT-2024-001</p>
  <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
  <p><strong>Parties:</strong></p>
  <p><strong>Party A:</strong> ABC Corporation, a corporation organized under the laws of the State of Delaware, with its principal place of business at 123 Business Street, New York, NY 10001</p>
  <p><strong>Party B:</strong> XYZ Enterprises, LLC, a limited liability company organized under the laws of the State of California, with its principal place of business at 456 Commerce Avenue, Los Angeles, CA 90210</p>
  
  <h2>1. RECITALS</h2>
  <p>WHEREAS, Party A is engaged in the business of software development and technology consulting;</p>
  <p>WHEREAS, Party B desires to engage Party A to provide certain software development services;</p>
  <p>WHEREAS, both parties wish to set forth the terms and conditions under which such services will be provided;</p>
  <p>NOW, THEREFORE, in consideration of the mutual promises and covenants contained herein, the parties agree as follows:</p>
  
  <h2>2. SERVICES</h2>
  <p>Party A shall provide the following services to Party B:</p>
  <ul>
    <li>Custom software development for web applications</li>
    <li>Database design and implementation</li>
    <li>System integration services</li>
    <li>Technical consulting and support</li>
    <li>Project management and coordination</li>
  </ul>
  
  <p>All services shall be performed in accordance with industry standards and best practices. Party A shall use reasonable efforts to complete the services in a timely manner and shall keep Party B informed of the progress of the work.</p>
  
  <div data-type="page-break"></div>
  <div data-type="page-header">LEGAL DOCUMENT - CONFIDENTIAL (Page 2)</div>
  
  <h2>3. COMPENSATION</h2>
  <p>In consideration for the services provided by Party A, Party B shall pay Party A as follows:</p>
  <ul>
    <li><strong>Hourly Rate:</strong> $150 per hour for senior developers</li>
    <li><strong>Project Rate:</strong> $25,000 for the initial phase</li>
    <li><strong>Additional Services:</strong> $200 per hour for specialized consulting</li>
  </ul>
  
  <p>Payment terms shall be net 30 days from the date of invoice. All payments shall be made in United States dollars by check or wire transfer to an account designated by Party A.</p>
  
  <h2>4. TERM AND TERMINATION</h2>
  <p>This agreement shall commence on the date of execution and shall continue for a period of one (1) year, unless earlier terminated as provided herein.</p>
  
  <p>Either party may terminate this agreement upon thirty (30) days written notice to the other party. In the event of termination, Party A shall be entitled to payment for all services performed up to the date of termination.</p>
  
  <h2>5. CONFIDENTIALITY</h2>
  <p>Both parties acknowledge that they may have access to confidential and proprietary information of the other party. Each party agrees to maintain the confidentiality of such information and not to disclose it to any third party without the prior written consent of the disclosing party.</p>
  
  <p>This confidentiality obligation shall survive the termination of this agreement for a period of five (5) years.</p>
  
  <div data-type="page-break"></div>
  <div data-type="page-header">LEGAL DOCUMENT - CONFIDENTIAL (Page 3)</div>
  
  <h2>6. INTELLECTUAL PROPERTY</h2>
  <p>All intellectual property rights in any work product created by Party A in connection with the services shall remain the property of Party A, unless otherwise agreed in writing.</p>
  
  <p>Party B shall have a non-exclusive, non-transferable license to use such work product solely for its internal business purposes.</p>
  
  <h2>7. WARRANTIES</h2>
  <p>Party A warrants that:</p>
  <ul>
    <li>The services will be performed in a professional and workmanlike manner</li>
    <li>The work product will be free from material defects</li>
    <li>Party A has the right and authority to enter into this agreement</li>
  </ul>
  
  <p>EXCEPT AS EXPRESSLY PROVIDED HEREIN, PARTY A MAKES NO OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.</p>
  
  <h2>8. LIMITATION OF LIABILITY</h2>
  <p>IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, LOSS OF DATA, OR BUSINESS INTERRUPTION.</p>
  
  <p>Party A's total liability under this agreement shall not exceed the total amount paid by Party B to Party A under this agreement.</p>
  
  <div data-type="page-footer">Page 3 of 3 | Contract Agreement | ${new Date().toLocaleDateString()}</div>
`

const DemoContent: React.FC = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Demo Content</h2>
      <p>This component provides sample legal document content that demonstrates the pagination features of the editor.</p>
      <p>The content includes:</p>
      <ul>
        <li>Multiple pages with proper page breaks</li>
        <li>Headers and footers on each page</li>
        <li>Legal document formatting</li>
        <li>Tables and lists</li>
        <li>Professional typography</li>
      </ul>
    </div>
  )
}

export default DemoContent
