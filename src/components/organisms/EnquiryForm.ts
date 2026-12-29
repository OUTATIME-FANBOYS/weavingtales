import { content } from '../../content'
import { Button } from '../atoms/Button'
import { Field } from '../atoms/Field'

export const EnquiryForm = () => `<form id="enquiry">
  ${Field('Your name', '<input name="name" autocomplete="name" required />')}
  ${Field('Email', '<input name="email" type="email" autocomplete="email" required />')}
  ${Field('Who is listening, and when?', '<textarea name="message" rows="3" required></textarea>')}
  ${Button(content.invite.submit, 'solid', 'type="submit"')}
  <p id="form-status" role="status"></p>
</form>`
