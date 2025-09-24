import { GET__COURSES, UPDATE__COURSE__LIST, ADD__COURSE, DELETE__COURSE, GET__COURSE__DETAILS } from "./courseTypes"

const init={
    courseInfo:[],
    updateCourseList: false,
    courseDetails: null
}


const courseReducer=(state=init,action)=>{
    
    switch(action.type){
        case GET__COURSES: return{
            ...state,
            courseInfo: action.payload
        }
        case UPDATE__COURSE__LIST: return{
            ...state,
            updateCourseList: action.payload
        }
        case ADD__COURSE: return{
            ...state,
            courseInfo: [...state.courseInfo, action.payload]
        }
        case DELETE__COURSE: return {
            ...state,
            courseInfo: state.courseInfo.filter(course => course.id !== action.payload), // Remove the course by ID
          };
        case GET__COURSE__DETAILS: return{
            ...state,
            courseDetails: action.payload
        }
        default : return state
    }
}

export default courseReducer