import * as FormioLoader from "../../../../src/helpers/FormioLoader";

export function DownloadPdfWizardRender() {
  const div = document.createElement("div");
  div.innerHTML = `
        <div id="formio" 
          class="qg-forms-v2"
          data-formio 
          data-formio-project-name="dev-svcwlpuksmwawwk" 
          data-formio-form-name="pdfDownloadDemo" 
          data-formio-env-url="api.forms.platforms.qld.gov.au" 
        ></div>
      `;

  setTimeout(() => {
    FormioLoader.initFormio();
  });

  return div;
}
