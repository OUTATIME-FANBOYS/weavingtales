import '@fontsource/limelight'
import '@fontsource/story-script'
import '@fontsource-variable/nunito-sans'
import './styles/index.css'
import { initEnquiryForm } from './components/organisms/EnquiryForm.client'
import { initStage } from './components/organisms/KamishibaiStage.client'

initStage(document.querySelector<HTMLElement>('.stage')!)
initEnquiryForm(document.querySelector<HTMLFormElement>('#enquiry')!)
