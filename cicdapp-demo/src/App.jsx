function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>CICD JENKINS DEMO</h1>

      <p>
        Jenkins source code uses <b>GitHub repository</b> <br />
        Set branch: <code>/main</code> <br />
        Poll SCM triggers option: <code>* * * * *</code>
      </p>

      <h3>Build Step 1: Windows Batch Command</h3>
      <ul>
        <li><code>call npm install</code></li>
        <li><code>call npm run build</code></li>
        <li>
          <code>rmdir "C:\path\to\tomcat9\webapps\jenkinsfrontdemo" /s /q</code>
        </li>
        <li>
          <code>mkdir "C:\path\to\tomcat9\webapps\jenkinsfrontdemo"</code>
        </li>
        <li>
          <code>xcopy dist "C:\path\to\tomcat9\webapps\jenkinsfrontdemo" /E /I /Y</code>
        </li>
      </ul>

      <h3>Build Step 2: Restart Tomcat 9</h3>
      <ul>
        <li><code>net stop Tomcat9</code></li>
        <li><code>net start Tomcat9</code></li>
      </ul>
    </div>
  );
}

export default App;
