import  bus from '../utils/bus'

export default  function useFlashMessage(){
    function setFlashMesage(msg, type){
        bus.emit('flash', {
            message: msg,
            type: type,
        })

    }

    return {setFlashMesage}
}