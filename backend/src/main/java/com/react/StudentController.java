
package com.react;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.react.entity.StudentEntity;

@RestController
@RequestMapping("/api")
public class StudentController {
	
  @GetMapping("/get")
  public List<String> getData(){
	  return List.of("yamini","yamu","yam");
	  
  }
  @PostMapping("/insert")
  public void createData(@RequestBody StudentEntity data) {
	  System.out.println("recived the data");
	  System.out.println("name:"+data.getName());
	  System.out.println("name:"+data.getEmail());
	  
  }
  

}
