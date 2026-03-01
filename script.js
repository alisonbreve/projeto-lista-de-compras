const input = document.querySelector('#new-item')
const button = document.querySelector('#btn-additem')
const ul = document.querySelector('.list-items ul')
const alert = document.querySelector('.alert')

button.addEventListener('click', () => {
  const li = document.createElement('li')

  const div = document.createElement('div')
  div.classList.add('item') 

  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'

  const p = document.createElement('p')
  p.textContent = input.value

  const img = document.createElement('img')
  img.src = 'assets/icons/remove.svg'
  img.alt = 'Ícone de lixeira'

  div.append(checkbox, p)
  li.append(div, img)

  ul.prepend(li)

  input.value = ''

  img.addEventListener('click', (e) => {
    const li = e.target.closest('li')
    li.remove()
    alert.classList.remove('alert-hidden')
    setTimeout(() => {
      alert.classList.add('alert-hidden')
    }, 4000)
  })
})

