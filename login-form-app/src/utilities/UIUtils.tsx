export  class UIUtils{
    static nullOrEmpty(obj:any) {

        if (obj === undefined || obj === null) {
            return true;
        }

        if (typeof obj === 'string' && obj.trim() === '') {
            return true;
        }

        if (Array.isArray(obj) && obj.length === 0) {
            return true;
        }

        if (typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === 0) {
            return true;
        }

        return false;
    }
}